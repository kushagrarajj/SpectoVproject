import assert from 'node:assert/strict';
import http from 'node:http';
import { AddressInfo } from 'node:net';
import { describe, it } from 'node:test';
import { createApp, CreateAppOptions } from './app';
import { loadServerConfig } from './config';
import { parseAndValidateUIPlan } from './geminiService';
import { UIPlan } from '../src/shared/uiPlan';

async function withTestServer(
  options: CreateAppOptions,
  fn: (baseUrl: string) => Promise<void>
): Promise<void> {
  const app = createApp(options);
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((err) => (err ? reject(err) : resolve()))
    );
  }
}

function makePlanJson(plan: UIPlan): string {
  return JSON.stringify(plan);
}

describe('MORPH AI Backend — POST /api/morph & Gemini Validation', () => {
  it('health endpoint returns ok', async () => {
    await withTestServer({}, async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/health`);
      assert.equal(res.status, 200);
      const body = (await res.json()) as { status: string };
      assert.equal(body.status, 'ok');
    });
  });

  it('Scenario 1: Failed transaction investigation returns validated transaction UIPlan', async () => {
    const mockPlan: UIPlan = {
      intent: 'transaction_investigation',
      mode: 'transaction',
      urgency: 'high',
      title: 'Transaction Investigation',
      layout: 'split',
      density: 'comfortable',
      transactionTab: 'failed',
      components: [
        { id: 'failed_transactions', priority: 1, visible: true },
        { id: 'root_cause', priority: 2, visible: true },
        { id: 'resolution_actions', priority: 3, visible: true },
      ],
      navigation: [
        { label: 'Failed Transactions', target: 'failed' },
        { label: 'Root Cause', target: 'root' },
        { label: 'Resolution', target: 'resolution' },
      ],
      reasoning: 'Prioritize failed payment investigation and error diagnostics.',
    };

    await withTestServer(
      { geminiOptions: { rawGenerator: async () => makePlanJson(mockPlan) } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: "Investigate today's failed transactions." }),
        });
        assert.equal(res.status, 200);
        const body = (await res.json()) as { plan: UIPlan; source: string };
        assert.equal(body.source, 'gemini');
        assert.equal(body.plan.mode, 'transaction');
        assert.equal(body.plan.transactionTab, 'failed');
        assert.equal(body.plan.urgency, 'high');
        assert.equal(body.plan.components[0].id, 'failed_transactions');
      }
    );
  });

  it('Scenario 2: Root cause investigation targets transaction mode with root tab', async () => {
    const mockPlan: UIPlan = {
      intent: 'root_cause_analysis',
      mode: 'transaction',
      urgency: 'high',
      title: 'Payment Failure Root Cause',
      layout: 'focused',
      density: 'comfortable',
      transactionTab: 'root',
      components: [
        { id: 'root_cause', priority: 1, visible: true },
        { id: 'failed_transactions', priority: 2, visible: true },
        { id: 'related_events', priority: 3, visible: true },
      ],
      navigation: [
        { label: 'Root Cause', target: 'root' },
        { label: 'Related Events', target: 'events' },
        { label: 'Failed Transactions', target: 'failed' },
      ],
      reasoning: 'Surface payment gateway root-cause diagnostics first.',
    };

    await withTestServer(
      { geminiOptions: { rawGenerator: async () => makePlanJson(mockPlan) } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'Why are payments failing?' }),
        });
        assert.equal(res.status, 200);
        const body = (await res.json()) as { plan: UIPlan };
        assert.equal(body.plan.intent, 'root_cause_analysis');
        assert.equal(body.plan.mode, 'transaction');
        assert.equal(body.plan.transactionTab, 'root');
      }
    );
  });

  it('Scenario 3: High-value inactive customer research returns customer UIPlan', async () => {
    const mockPlan: UIPlan = {
      intent: 'customer_intelligence',
      mode: 'customer',
      urgency: 'medium',
      title: 'Customer Intelligence',
      layout: 'split',
      density: 'comfortable',
      customerTab: 'overview',
      components: [
        { id: 'customer_segmentation', priority: 1, visible: true },
        { id: 'customer_list', priority: 2, visible: true },
        { id: 'customer_details', priority: 3, visible: true },
      ],
      navigation: [
        { label: 'Overview', target: 'overview' },
        { label: 'Segments', target: 'segments' },
        { label: 'Customer List', target: 'list' },
      ],
      reasoning: 'Highlight high-CLV customers showing 30-day inactivity.',
    };

    await withTestServer(
      { geminiOptions: { rawGenerator: async () => makePlanJson(mockPlan) } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: 'Find our best customers who have stopped buying.',
          }),
        });
        assert.equal(res.status, 200);
        const body = (await res.json()) as { plan: UIPlan };
        assert.equal(body.plan.mode, 'customer');
        assert.equal(body.plan.intent, 'customer_intelligence');
      }
    );
  });

  it('Scenario 4: Urgent operational attention returns critical triage UIPlan', async () => {
    const mockPlan: UIPlan = {
      intent: 'urgent_operations',
      mode: 'urgent',
      urgency: 'critical',
      title: 'Operations Command Centre',
      layout: 'triage',
      density: 'compact',
      urgentTab: 'alerts',
      components: [
        { id: 'priority_alerts', priority: 1, visible: true },
        { id: 'pending_approvals', priority: 2, visible: true },
        { id: 'overdue_tasks', priority: 3, visible: true },
      ],
      navigation: [
        { label: 'Alerts', target: 'alerts' },
        { label: 'Pending Actions', target: 'pending' },
        { label: 'Risks', target: 'risks' },
      ],
      reasoning: 'Surface critical operational alerts and SLA escalations immediately.',
    };

    await withTestServer(
      { geminiOptions: { rawGenerator: async () => makePlanJson(mockPlan) } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'What needs my attention right now?' }),
        });
        assert.equal(res.status, 200);
        const body = (await res.json()) as { plan: UIPlan };
        assert.equal(body.plan.mode, 'urgent');
        assert.equal(body.plan.urgency, 'critical');
        assert.equal(body.plan.density, 'compact');
      }
    );
  });

  it('Scenario 5: General analytics returns analytics mode UIPlan', async () => {
    const mockPlan: UIPlan = {
      intent: 'performance_analytics',
      mode: 'analytics',
      urgency: 'low',
      title: 'Performance Analytics',
      layout: 'grid',
      density: 'comfortable',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'gateway_breakdown', priority: 2, visible: true },
      ],
      navigation: [
        { label: 'Analytics', target: 'analytics' },
        { label: 'Overview', target: 'overview' },
      ],
      reasoning: 'Display revenue velocity, conversion trends, and gateway health.',
    };

    await withTestServer(
      { geminiOptions: { rawGenerator: async () => makePlanJson(mockPlan) } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'Show me revenue and conversion trends.' }),
        });
        assert.equal(res.status, 200);
        const body = (await res.json()) as { plan: UIPlan };
        assert.equal(body.plan.mode, 'analytics');
        assert.equal(body.plan.intent, 'performance_analytics');
      }
    );
  });

  it('Scenario 6: Default dashboard restoration returns overview UIPlan', async () => {
    const mockPlan: UIPlan = {
      intent: 'default_overview',
      mode: 'overview',
      urgency: 'low',
      title: 'Default Dashboard',
      layout: 'grid',
      density: 'comfortable',
      components: [
        { id: 'kpi_metrics', priority: 1, visible: true },
        { id: 'performance_charts', priority: 2, visible: true },
        { id: 'recent_transactions', priority: 3, visible: true },
        { id: 'notifications_tasks', priority: 4, visible: true },
      ],
      navigation: [
        { label: 'Overview', target: 'overview' },
        { label: 'Analytics', target: 'analytics' },
      ],
      reasoning: 'Restore default business overview dashboard.',
    };

    await withTestServer(
      { geminiOptions: { rawGenerator: async () => makePlanJson(mockPlan) } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'Give me a business overview.' }),
        });
        assert.equal(res.status, 200);
        const body = (await res.json()) as { plan: UIPlan };
        assert.equal(body.plan.mode, 'overview');
        assert.equal(body.plan.intent, 'default_overview');
      }
    );
  });

  it('Scenario 7: Invalid Gemini responses (non-JSON, disallowed enums, extra fields) are rejected with 502', async () => {
    // 7a. Non-JSON output
    await withTestServer(
      { geminiOptions: { rawGenerator: async () => 'not valid json at all' } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'Investigate failed transactions' }),
        });
        assert.equal(res.status, 502);
        const body = (await res.json()) as { code: string };
        assert.equal(body.code, 'INVALID_AI_RESPONSE');
      }
    );

    // 7b. Disallowed component ID / script injection attempt
    const invalidPlan = JSON.stringify({
      intent: 'transaction_investigation',
      mode: 'transaction',
      urgency: 'high',
      title: 'Hacked',
      layout: 'split',
      density: 'comfortable',
      components: [{ id: '<script>alert(1)</script>', priority: 1, visible: true }],
      navigation: [{ label: 'Failed', target: 'failed' }],
      reasoning: 'Injected component.',
    });

    await withTestServer(
      { geminiOptions: { rawGenerator: async () => invalidPlan } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'Investigate failed transactions' }),
        });
        assert.equal(res.status, 502);
        const body = (await res.json()) as { code: string };
        assert.equal(body.code, 'INVALID_AI_RESPONSE');
      }
    );

    // 7c. Direct parser rejection of disallowed mode
    assert.throws(
      () =>
        parseAndValidateUIPlan(
          JSON.stringify({
            intent: 'transaction_investigation',
            mode: 'arbitrary_admin_panel',
            urgency: 'high',
            title: 'Invalid',
            layout: 'split',
            density: 'comfortable',
            components: [{ id: 'failed_transactions', priority: 1, visible: true }],
            navigation: [],
            reasoning: 'Invalid mode.',
          })
        ),
      /failed schema validation/
    );
  });

  it('Scenario 8: Missing API key returns 503 MISSING_API_KEY without exposing secrets', async () => {
    const configWithPlaceholder = loadServerConfig({
      GEMINI_API_KEY: 'MY_GEMINI_API_KEY',
      NODE_ENV: 'development',
    });
    assert.equal(configWithPlaceholder.geminiApiKey, '');
    assert.equal(configWithPlaceholder.port, 3001);

    await withTestServer(
      { geminiOptions: { apiKey: '' } },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'What needs my attention right now?' }),
        });
        assert.equal(res.status, 503);
        const body = (await res.json()) as { code: string; error: string };
        assert.equal(body.code, 'MISSING_API_KEY');
        assert.ok(!JSON.stringify(body).includes('AIza'));
      }
    );
  });

  it('Scenario 10: Malformed user inputs return 400 INVALID_INPUT', async () => {
    await withTestServer(
      { geminiOptions: { apiKey: '' } },
      async (baseUrl) => {
        const invalidBodies = [
          JSON.stringify({ query: '' }),
          JSON.stringify({ query: '     ' }),
          JSON.stringify({ query: 12345 }),
          JSON.stringify({}),
          JSON.stringify({ query: 'a'.repeat(501) }),
          '{malformed-json',
        ];

        for (const rawBody of invalidBodies) {
          const res = await fetch(`${baseUrl}/api/morph`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: rawBody,
          });
          assert.equal(res.status, 400, `Expected 400 for body: ${rawBody.slice(0, 40)}`);
          const body = (await res.json()) as { code: string };
          assert.equal(body.code, 'INVALID_INPUT');
        }
      }
    );
  });

  it('Timeout in Gemini call returns 504 AI_TIMEOUT', async () => {
    await withTestServer(
      {
        geminiOptions: {
          timeoutMs: 30,
          rawGenerator: () =>
            new Promise<string>((resolve) => {
              setTimeout(() => resolve('{}'), 200);
            }),
        },
      },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/morph`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'Show pending approvals' }),
        });
        assert.equal(res.status, 504);
        const body = (await res.json()) as { code: string };
        assert.equal(body.code, 'AI_TIMEOUT');
      }
    );
  });
});
