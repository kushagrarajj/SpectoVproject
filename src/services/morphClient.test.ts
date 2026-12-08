import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { requestMorphPlan } from './morphClient';
import { buildFallbackPlan } from '../utils/fallbackPlan';
import { resolveAdaptiveConfig } from '../components/AdaptiveWorkspaceRenderer';
import { getAdaptationStatusLabel } from '../components/CommandBar';
import { UIPlan } from '../shared/uiPlan';

describe('MORPH AI Frontend Client, Fallback Engine & Adaptive Resolver', () => {
  it('Scenario 9: Backend unavailable triggers safe fallback plan with NETWORK_ERROR', async () => {
    const failingFetch: typeof fetch = async () => {
      throw new TypeError('Failed to fetch');
    };

    const result = await requestMorphPlan("Investigate today's failed transactions.", {
      fetchImpl: failingFetch,
    });

    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.source, 'fallback');
      assert.equal(result.errorCode, 'NETWORK_ERROR');
      assert.equal(result.plan.mode, 'transaction');
      assert.equal(result.plan.transactionTab, 'failed');
    }
  });

  it('Server 503 missing API key triggers safe fallback routing', async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          error: 'Gemini API key is not configured on the server.',
          code: 'MISSING_API_KEY',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );

    const result = await requestMorphPlan('Find our best customers who have stopped buying.', {
      fetchImpl: mockFetch,
    });

    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.source, 'fallback');
      assert.equal(result.errorCode, 'MISSING_API_KEY');
      assert.equal(result.plan.mode, 'customer');
    }
  });

  it('Corrupted 200 payload from server is rejected by Zod and safely falls back', async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          plan: { mode: 'invalid_mode', components: [] },
          source: 'gemini',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );

    const result = await requestMorphPlan('What needs my attention right now?', {
      fetchImpl: mockFetch,
    });

    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.source, 'fallback');
      assert.equal(result.errorCode, 'INVALID_AI_RESPONSE');
      assert.equal(result.plan.mode, 'urgent');
    }
  });

  it('Malformed user input fails client-side validation before calling network', async () => {
    let fetchCalled = false;
    const spyFetch: typeof fetch = async () => {
      fetchCalled = true;
      return new Response('{}', { status: 200 });
    };

    const emptyRes = await requestMorphPlan('   ', { fetchImpl: spyFetch });
    assert.equal(emptyRes.ok, false);
    if (!emptyRes.ok) {
      assert.equal(emptyRes.code, 'INVALID_INPUT');
    }
    assert.equal(fetchCalled, false);

    const tooLongRes = await requestMorphPlan('x'.repeat(501), { fetchImpl: spyFetch });
    assert.equal(tooLongRes.ok, false);
    assert.equal(fetchCalled, false);
  });

  it('Fallback engine accurately maps all 6 core natural-language intent categories', () => {
    const failed = buildFallbackPlan("Investigate today's failed transactions.");
    assert.equal(failed.mode, 'transaction');
    assert.equal(failed.transactionTab, 'failed');

    const root = buildFallbackPlan('Why are payments failing?');
    assert.equal(root.mode, 'transaction');
    assert.equal(root.intent, 'root_cause_analysis');
    assert.equal(root.transactionTab, 'root');

    const customerA = buildFallbackPlan('Find our best customers who have stopped buying.');
    const customerB = buildFallbackPlan('Show me customers at risk of leaving.');
    assert.equal(customerA.mode, 'customer');
    assert.equal(customerB.mode, 'customer');

    const urgentA = buildFallbackPlan('What needs my attention right now?');
    const urgentB = buildFallbackPlan('Show pending approvals and critical alerts.');
    assert.equal(urgentA.mode, 'urgent');
    assert.equal(urgentB.mode, 'urgent');
    assert.equal(urgentB.urgentTab, 'pending');

    const analytics = buildFallbackPlan('Show me revenue and conversion trends.');
    assert.equal(analytics.mode, 'analytics');

    const overview = buildFallbackPlan('Give me a business overview.');
    assert.equal(overview.mode, 'overview');
  });

  it('Fallback intent routing: required 6-query regression suite', () => {
    // Requirement: analytics/reporting queries must never land on transaction.

    const weeklyReport = buildFallbackPlan('Help me prepare a weekly business report');
    assert.equal(weeklyReport.mode, 'analytics', 'weekly business report → analytics');
    assert.equal(weeklyReport.intent, 'performance_analytics');

    const revenueTrends = buildFallbackPlan('Show me revenue trends this month');
    assert.equal(revenueTrends.mode, 'analytics', 'revenue trends → analytics');
    assert.equal(revenueTrends.intent, 'performance_analytics');

    const failedPayments = buildFallbackPlan('Investigate failed payments');
    assert.equal(failedPayments.mode, 'transaction', 'failed payments → transaction');
    assert.equal(failedPayments.intent, 'transaction_investigation');
    assert.equal(failedPayments.transactionTab, 'failed');

    const inactiveCustomers = buildFallbackPlan('Find inactive high-value customers');
    assert.equal(inactiveCustomers.mode, 'customer', 'inactive high-value customers → customer');
    assert.equal(inactiveCustomers.intent, 'customer_intelligence');

    const criticalAlerts = buildFallbackPlan('Show critical operational alerts');
    assert.equal(criticalAlerts.mode, 'urgent', 'critical operational alerts → urgent');
    assert.equal(criticalAlerts.intent, 'urgent_operations');

    // Unknown intent must return overview, never transaction.
    const unknown = buildFallbackPlan('Help me plan a birthday party');
    assert.equal(unknown.mode, 'overview', 'unknown intent → overview (not transaction)');
    assert.equal(unknown.intent, 'default_overview');
    // Every plan must pass Zod validation — UIPlanSchema.parse inside buildFallbackPlan
    // already throws on invalid output, so reaching this line confirms validity.
  });

  it('Unknown intent returns unknown_intent source and preserves workspace state', async () => {
    // Simulate backend unavailable — morphClient falls back to buildFallbackPlan.
    // A query with no supported domain keyword resolves to default_overview
    // in branch 9. morphClient must signal this as 'unknown_intent', not 'fallback',
    // so the caller knows not to apply the plan or add a history entry.
    const failingFetch: typeof fetch = async () => {
      throw new TypeError('Failed to fetch');
    };

    const result = await requestMorphPlan('Help me plan a birthday party', {
      fetchImpl: failingFetch,
    });

    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.source, 'unknown_intent',
        'unrecognised query must signal unknown_intent, not fallback');
      assert.equal(result.plan.mode, 'overview');
      assert.equal(result.plan.intent, 'default_overview');
      assert.equal(result.errorCode, 'NETWORK_ERROR');
    }
  });

  it('Unknown intent via server 5xx also returns unknown_intent source', async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({ error: 'Service unavailable.', code: 'AI_UPSTREAM_ERROR' }),
        { status: 502, headers: { 'Content-Type': 'application/json' } }
      );

    const result = await requestMorphPlan('Prepare a birthday party', {
      fetchImpl: mockFetch,
    });

    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.source, 'unknown_intent',
        '"Prepare a birthday party" must be unknown_intent, not fallback');
      assert.equal(result.plan.mode, 'overview');
    }
  });

  it('Explicit overview request via network error returns fallback, not unknown_intent', async () => {
    // A deliberate overview/reset request must NOT be classified as unknown intent
    // even though buildFallbackPlan returns default_overview for it.
    const failingFetch: typeof fetch = async () => {
      throw new TypeError('Failed to fetch');
    };

    for (const q of [
      'Give me the default overview',
      'Reset to home',
      'Show overview dashboard',
    ]) {
      const result = await requestMorphPlan(q, { fetchImpl: failingFetch });
      assert.equal(result.ok, true);
      if (result.ok) {
        assert.equal(result.source, 'fallback',
          `"${q}" must return fallback source, not unknown_intent`);
        assert.equal(result.plan.mode, 'overview');
      }
    }
  });

  it('Supported requests still return fallback source (not unknown_intent) when backend is down', async () => {
    // Verifies that the unknown_intent detection does not accidentally fire
    // for supported domains when the backend is unavailable.
    const failingFetch: typeof fetch = async () => {
      throw new TypeError('Failed to fetch');
    };

    const cases: [string, string][] = [
      ["Investigate failed payments",         'transaction'],
      ["Find inactive high-value customers",  'customer'],
      ["Show me everything needing immediate attention", 'urgent'],
      ["Prepare a weekly business report",    'analytics'],
    ];

    for (const [query, expectedMode] of cases) {
      const result = await requestMorphPlan(query, { fetchImpl: failingFetch });
      assert.equal(result.ok, true);
      if (result.ok) {
        assert.equal(result.source, 'fallback',
          `"${query}" must return fallback source`);
        assert.equal(result.plan.mode, expectedMode,
          `"${query}" must route to ${expectedMode}`);
      }
    }
  });

  it('Fallback false-positive refinement: domain-gated root-cause and analytics phrases', () => {
    // ── Root-cause: 'why did' and 'what caused' require payment context ──────
    // Without payment domain → overview (not root-cause / transaction).
    const birthdayFail = buildFallbackPlan('Why did my birthday party fail?');
    assert.equal(birthdayFail.mode, 'overview',
      '"Why did my birthday party fail?" must not route to transaction');
    assert.equal(birthdayFail.intent, 'default_overview');

    // With payment domain → transaction root-cause.
    const paymentFail = buildFallbackPlan('Why did my payment fail?');
    assert.equal(paymentFail.mode, 'transaction',
      '"Why did my payment fail?" must route to transaction root-cause');
    assert.equal(paymentFail.intent, 'root_cause_analysis');
    assert.equal(paymentFail.transactionTab, 'root');

    // 'what caused' + payment context → transaction root-cause.
    const gatewayTimeout = buildFallbackPlan('What caused the payment gateway timeout?');
    assert.equal(gatewayTimeout.mode, 'transaction',
      '"What caused the payment gateway timeout?" must route to transaction root-cause');
    assert.equal(gatewayTimeout.intent, 'root_cause_analysis');
    assert.equal(gatewayTimeout.transactionTab, 'root');

    // ── Analytics: 'prepare' requires reporting context ───────────────────────
    // Without reporting context → overview (not analytics).
    const birthdayParty = buildFallbackPlan('Prepare a birthday party');
    assert.equal(birthdayParty.mode, 'overview',
      '"Prepare a birthday party" must not route to analytics');
    assert.equal(birthdayParty.intent, 'default_overview');

    // With reporting context → analytics.
    const weeklyBizReport = buildFallbackPlan('Prepare a weekly business report');
    assert.equal(weeklyBizReport.mode, 'analytics',
      '"Prepare a weekly business report" must route to analytics');
    assert.equal(weeklyBizReport.intent, 'performance_analytics');
  });

  it('Adaptation status label: Gemini success, fallback success, and unknown intent', async () => {
    // ── Pure label function ───────────────────────────────────────────────────
    // Requirement 1: Gemini plan → "Adapted by Gemini AI"
    assert.equal(
      getAdaptationStatusLabel('gemini'),
      'Adapted by Gemini AI',
      'gemini source must show "Adapted by Gemini AI"'
    );

    // Requirement 2: Fallback plan → "Adapted using Safe Fallback"
    assert.equal(
      getAdaptationStatusLabel('fallback'),
      'Adapted using Safe Fallback',
      'fallback source must show "Adapted using Safe Fallback"'
    );

    // Requirement 3: Fallback must NOT show the Gemini label
    assert.notEqual(
      getAdaptationStatusLabel('fallback'),
      'Adapted by Gemini AI',
      'fallback source must never claim Gemini adaptation'
    );

    // Requirement 3 (inverse): Gemini must NOT show the fallback label
    assert.notEqual(
      getAdaptationStatusLabel('gemini'),
      'Adapted using Safe Fallback',
      'gemini source must never show fallback label'
    );

    // unknown_intent and null never reach the adapted-status badge (the
    // workspace stays on overview), but the function must still return
    // a safe non-empty string rather than throw or return empty.
    const unknownLabel = getAdaptationStatusLabel('unknown_intent');
    assert.ok(typeof unknownLabel === 'string' && unknownLabel.length > 0,
      'unknown_intent must return a non-empty string');
    const nullLabel = getAdaptationStatusLabel(null);
    assert.ok(typeof nullLabel === 'string' && nullLabel.length > 0,
      'null must return a non-empty string');

    assert.equal(
      getAdaptationStatusLabel('unknown_intent'),
      'Workspace adapted'
    );

    assert.equal(
      getAdaptationStatusLabel(null),
      'Workspace adapted'
    );

    // ── Integration: label matches source returned by morphClient ─────────────

    // Gemini success path: mock server returns a valid plan with source 'gemini'
    const geminiPlan: UIPlan = {
      intent: 'transaction_investigation',
      mode: 'transaction',
      urgency: 'high',
      title: 'Failed Transaction Investigation',
      layout: 'split',
      density: 'comfortable',
      transactionTab: 'failed',
      components: [{ id: 'kpi_metrics', priority: 1, visible: true }],
      navigation: [{ label: 'Failed Transactions', target: 'failed' }],
      reasoning: 'Switched to transaction investigation mode.',
    };
    const geminiMock: typeof fetch = async () =>
      new Response(
        JSON.stringify({ plan: geminiPlan, source: 'gemini' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    const geminiResult = await requestMorphPlan("Investigate today's failed transactions", {
      fetchImpl: geminiMock,
    });
    assert.equal(geminiResult.ok, true);
    if (geminiResult.ok) {
      assert.equal(geminiResult.source, 'gemini');
      assert.equal(
        getAdaptationStatusLabel(geminiResult.source),
        'Adapted by Gemini AI',
        'Gemini result must map to "Adapted by Gemini AI"'
      );
    }

    // Fallback path: server returns 503, morphClient falls back
    const fallbackMock: typeof fetch = async () =>
      new Response(
        JSON.stringify({ error: 'API key missing.', code: 'MISSING_API_KEY' }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    const fallbackResult = await requestMorphPlan('Investigate failed payments', {
      fetchImpl: fallbackMock,
    });
    assert.equal(fallbackResult.ok, true);
    if (fallbackResult.ok) {
      assert.equal(fallbackResult.source, 'fallback');
      assert.equal(
        getAdaptationStatusLabel(fallbackResult.source),
        'Adapted using Safe Fallback',
        'Fallback result must map to "Adapted using Safe Fallback"'
      );
    }

    // Unknown intent path: unrecognised query with network failure
    const failingFetch: typeof fetch = async () => {
      throw new TypeError('Failed to fetch');
    };
    const unknownResult = await requestMorphPlan('Help me plan a birthday party', {
      fetchImpl: failingFetch,
    });
    assert.equal(unknownResult.ok, true);
    if (unknownResult.ok) {
      assert.equal(unknownResult.source, 'unknown_intent');
      // unknown_intent never reaches the status badge in the UI (App.tsx
      // returns early and shows a clarification error instead), but the
      // label function must still not throw.
      assert.doesNotThrow(() => getAdaptationStatusLabel(unknownResult.source));
    }
  });

  it('Adaptive resolver applies priority ordering, component visibility, and density overrides safely', () => {
    const plan: UIPlan = {
      intent: 'root_cause_analysis',
      mode: 'transaction',
      urgency: 'high',
      title: 'Root Cause Investigation',
      layout: 'focused',
      density: 'compact',
      transactionTab: 'root',
      components: [
        { id: 'failed_transactions', priority: 3, visible: false },
        { id: 'root_cause', priority: 1, visible: true },
        { id: 'kpi_metrics', priority: 2, visible: true },
      ],
      navigation: [{ label: 'Root Cause', target: 'root' }],
      reasoning: 'Focus on root-cause diagnostics and hide raw failed table.',
    };

    const autoDensity = resolveAdaptiveConfig(
      'transaction',
      plan,
      [],
      false,
      false,
      'failed',
      'overview',
      'alerts'
    );
    assert.deepEqual(autoDensity.orderedVisibleComponents, ['root_cause', 'kpi_metrics']);
    assert.ok(autoDensity.effectiveHiddenWidgets.includes('table'));
    assert.equal(autoDensity.effectiveCompact, true);
    assert.equal(autoDensity.transactionTab, 'root');

    // Manual density override from CustomizeDrawer takes precedence over plan density
    const manualDensity = resolveAdaptiveConfig(
      'transaction',
      plan,
      ['kpis'],
      false,
      true,
      'failed',
      'overview',
      'alerts'
    );
    assert.equal(manualDensity.effectiveCompact, false);
    assert.ok(manualDensity.effectiveHiddenWidgets.includes('kpis'));
    assert.ok(manualDensity.effectiveHiddenWidgets.includes('table'));
  });
});
