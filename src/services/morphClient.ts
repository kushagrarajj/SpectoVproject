import {
  MorphApiErrorResponse,
  MorphErrorCode,
  MorphRequestSchema,
  UIPlan,
  UIPlanSchema,
} from '../shared/uiPlan';
import { buildFallbackPlan } from '../utils/fallbackPlan';

export type MorphClientResult =
  | {
      ok: true;
      plan: UIPlan;
      source: 'gemini' | 'fallback' | 'unknown_intent';
      fallbackReason?: string;
      errorCode?: MorphErrorCode;
    }
  | {
      ok: false;
      error: string;
      code: MorphErrorCode;
    };

export interface RequestMorphOptions {
  endpoint?: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

/**
 * Returns true when the user explicitly requested an overview/reset, so we
 * don't misclassify a legitimate "give me the overview" command as unknown
 * intent just because it falls into branch-1 of buildFallbackPlan.
 * Must mirror the keyword set used in buildFallbackPlan branch-1.
 */
function isExplicitOverviewRequest(q: string): boolean {
  const lower = q.trim().toLowerCase();
  return (
    lower.includes('reset') ||
    lower.includes('default') ||
    lower.includes('overview') ||
    lower.includes('home') ||
    lower.includes('original dashboard') ||
    lower.includes('business overview')
  );
}

export async function requestMorphPlan(
  query: string,
  options: RequestMorphOptions = {}
): Promise<MorphClientResult> {
  const inputValidation = MorphRequestSchema.safeParse({ query });
  if (!inputValidation.success) {
    return {
      ok: false,
      error: inputValidation.error.issues[0]?.message ?? 'Please enter a valid command.',
      code: 'INVALID_INPUT',
    };
  }

  const sanitizedQuery = inputValidation.data.query;
  const endpoint = options.endpoint ?? '/api/morph';
  const fetchFn = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? 18000;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: sanitizedQuery }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    let data: unknown = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (response.status === 400) {
      const apiErr = data as Partial<MorphApiErrorResponse> | null;
      return {
        ok: false,
        error: apiErr?.error ?? 'Please enter a valid workspace command.',
        code: 'INVALID_INPUT',
      };
    }

    if (!response.ok) {
      const apiErr = data as Partial<MorphApiErrorResponse> | null;
      const code: MorphErrorCode = apiErr?.code ?? 'AI_UPSTREAM_ERROR';
      const reason =
        apiErr?.error ??
        'Gemini service is currently unavailable. Applied safe fallback routing.';
      const fallbackPlan = buildFallbackPlan(sanitizedQuery);
      // If the fallback itself returned overview for an unrecognised query,
      // signal unknown intent so the caller can show a clarification rather
      // than silently resetting.
      if (
        fallbackPlan.intent === 'default_overview' &&
        !isExplicitOverviewRequest(sanitizedQuery)
      ) {
        return {
          ok: true,
          plan: fallbackPlan,
          source: 'unknown_intent',
          fallbackReason: reason,
          errorCode: code,
        };
      }
      return {
        ok: true,
        plan: fallbackPlan,
        source: 'fallback',
        fallbackReason: reason,
        errorCode: code,
      };
    }

    const planCandidate =
      data && typeof data === 'object' && 'plan' in data
        ? (data as { plan: unknown }).plan
        : null;

    const validatedPlan = UIPlanSchema.safeParse(planCandidate);
    if (!validatedPlan.success) {
      return {
        ok: true,
        plan: buildFallbackPlan(sanitizedQuery),
        source: 'fallback',
        fallbackReason:
          'Received an invalid workspace plan from server. Applied safe fallback routing.',
        errorCode: 'INVALID_AI_RESPONSE',
      };
    }

    // Gemini is online and returned a valid plan. If it chose overview for a
    // query that doesn't look like an explicit reset, treat it as unknown
    // intent so the user gets a clarification instead of a silent no-op.
    const plan = validatedPlan.data;
    if (
      plan.intent === 'default_overview' &&
      !isExplicitOverviewRequest(sanitizedQuery)
    ) {
      return {
        ok: true,
        plan,
        source: 'unknown_intent',
      };
    }

    return {
      ok: true,
      plan,
      source: 'gemini',
    };
  } catch (err) {
    clearTimeout(timer);
    const isAbort = err instanceof Error && err.name === 'AbortError';
    const fallbackPlan = buildFallbackPlan(sanitizedQuery);
    if (
      fallbackPlan.intent === 'default_overview' &&
      !isExplicitOverviewRequest(sanitizedQuery)
    ) {
      return {
        ok: true,
        plan: fallbackPlan,
        source: 'unknown_intent',
        fallbackReason: isAbort
          ? 'AI workspace request timed out. Applied safe fallback routing.'
          : 'Backend AI service unreachable. Applied safe fallback routing.',
        errorCode: isAbort ? 'AI_TIMEOUT' : 'NETWORK_ERROR',
      };
    }
    return {
      ok: true,
      plan: fallbackPlan,
      source: 'fallback',
      fallbackReason: isAbort
        ? 'AI workspace request timed out. Applied safe fallback routing.'
        : 'Backend AI service unreachable. Applied safe fallback routing.',
      errorCode: isAbort ? 'AI_TIMEOUT' : 'NETWORK_ERROR',
    };
  }
}
