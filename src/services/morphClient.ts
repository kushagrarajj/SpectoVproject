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
      source: 'gemini' | 'fallback';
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
      return {
        ok: true,
        plan: buildFallbackPlan(sanitizedQuery),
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

    return {
      ok: true,
      plan: validatedPlan.data,
      source: 'gemini',
    };
  } catch (err) {
    clearTimeout(timer);
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: true,
      plan: buildFallbackPlan(sanitizedQuery),
      source: 'fallback',
      fallbackReason: isAbort
        ? 'AI workspace request timed out. Applied safe fallback routing.'
        : 'Backend AI service unreachable. Applied safe fallback routing.',
      errorCode: isAbort ? 'AI_TIMEOUT' : 'NETWORK_ERROR',
    };
  }
}
