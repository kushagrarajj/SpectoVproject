import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  ALLOWED_COMPONENT_IDS,
  ALLOWED_CUSTOMER_TABS,
  ALLOWED_DENSITIES,
  ALLOWED_INTENTS,
  ALLOWED_LAYOUTS,
  ALLOWED_MODES,
  ALLOWED_NAV_TARGETS,
  ALLOWED_TRANSACTION_TABS,
  ALLOWED_URGENCY_LEVELS,
  ALLOWED_URGENT_TABS,
  MorphErrorCode,
  UIPlan,
  UIPlanSchema,
} from '../src/shared/uiPlan';
import { loadServerConfig } from './config';

export class MorphServiceError extends Error {
  public readonly statusCode: number;
  public readonly code: MorphErrorCode;

  constructor(message: string, statusCode: number, code: MorphErrorCode) {
    super(message);
    this.name = 'MorphServiceError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

export type RawPlanGenerator = (query: string) => Promise<string>;

const SYSTEM_INSTRUCTION = `You are the adaptive workspace intelligence engine for MORPH AI — Adaptive OS, an enterprise payments, operations, and customer intelligence platform.

Your job is to interpret the user's natural-language objective and return a strictly valid JSON UIPlan object that adapts the existing workspace interface.

Available workspace modes:
- "overview": Default business overview dashboard (KPIs, 7-day revenue trend, transaction activity, customer growth, recent transactions, notifications, pending tasks).
- "analytics": Performance analytics view (GMV, auth success rate, ticket size, net margin, payment gateway performance breakdown).
- "transaction": Transaction investigation view for failed payments, error distribution, root-cause diagnostics, related system events, and failover/retry resolution.
- "customer": Customer intelligence view for high-value accounts, inactive VIPs (30d+), CLV segmentation, purchase activity, and retention outreach.
- "urgent": Operations Command Centre for critical alerts (P0/P1), overdue SLA tasks, pending approvals, recommended immediate actions, and operational risk index.

Guidelines:
1. Understand natural-language intent regardless of exact phrasing.
   - Questions about why payments are failing, gateway timeouts, or diagnosing errors -> mode: "transaction", intent: "root_cause_analysis", transactionTab: "root".
   - Investigating failed transactions or error codes -> mode: "transaction", intent: "transaction_investigation", transactionTab: "failed".
   - Fixing/retrying/failover for failed transactions -> mode: "transaction", intent: "transaction_investigation", transactionTab: "resolution".
   - Best/VIP customers who stopped buying, churn risk, inactive 30d+, CLV -> mode: "customer", intent: "customer_intelligence".
   - What needs attention right now, critical alerts, pending approvals, overdue tasks, SLA risks -> mode: "urgent", intent: "urgent_operations".
   - Revenue trends, conversion rates, gateway telemetry, performance analytics -> mode: "analytics", intent: "performance_analytics".
   - Restoring default dashboard or general business overview -> mode: "overview", intent: "default_overview".
2. Populate "components" with the most relevant allowed component IDs for the chosen mode, ordered by priority (1 = highest). Set visible: true for active components and visible: false if a secondary section should be de-emphasized for focused tasks.
3. Populate "navigation" with 2 to 4 concise, task-specific workflow links using only allowed navigation targets.
4. Choose "layout" ("grid" | "split" | "focused" | "triage"), "density" ("comfortable" | "compact"), and "urgency" ("low" | "medium" | "high" | "critical") to match the user's operational context.
5. Write a clear, concise 1-sentence "reasoning" explaining how the workspace was adapted (under 220 characters).
6. Output ONLY JSON matching the schema. Never include code, HTML, or markdown fences.`;

const UI_PLAN_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    intent: {
      type: Type.STRING,
      enum: [...ALLOWED_INTENTS],
      description: 'Classified operational intent.',
    },
    mode: {
      type: Type.STRING,
      enum: [...ALLOWED_MODES],
      description: 'Target workspace mode.',
    },
    urgency: {
      type: Type.STRING,
      enum: [...ALLOWED_URGENCY_LEVELS],
      description: 'Operational urgency level.',
    },
    title: {
      type: Type.STRING,
      description: 'Concise workspace view title.',
    },
    layout: {
      type: Type.STRING,
      enum: [...ALLOWED_LAYOUTS],
      description: 'Preferred workspace layout mode.',
    },
    density: {
      type: Type.STRING,
      enum: [...ALLOWED_DENSITIES],
      description: 'Information density setting.',
    },
    transactionTab: {
      type: Type.STRING,
      enum: [...ALLOWED_TRANSACTION_TABS],
      description: 'Active tab when mode is transaction.',
    },
    customerTab: {
      type: Type.STRING,
      enum: [...ALLOWED_CUSTOMER_TABS],
      description: 'Active tab when mode is customer.',
    },
    urgentTab: {
      type: Type.STRING,
      enum: [...ALLOWED_URGENT_TABS],
      description: 'Active tab when mode is urgent.',
    },
    components: {
      type: Type.ARRAY,
      description: 'Ordered allowlisted workspace components with priority and visibility.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: {
            type: Type.STRING,
            enum: [...ALLOWED_COMPONENT_IDS],
          },
          priority: {
            type: Type.INTEGER,
          },
          visible: {
            type: Type.BOOLEAN,
          },
        },
        required: ['id', 'priority', 'visible'],
      },
    },
    navigation: {
      type: Type.ARRAY,
      description: 'Task-specific navigation items.',
      items: {
        type: Type.OBJECT,
        properties: {
          label: {
            type: Type.STRING,
          },
          target: {
            type: Type.STRING,
            enum: [...ALLOWED_NAV_TARGETS],
          },
        },
        required: ['label', 'target'],
      },
    },
    reasoning: {
      type: Type.STRING,
      description: 'Short explanation of why the workspace was adapted this way.',
    },
  },
  required: [
    'intent',
    'mode',
    'urgency',
    'title',
    'layout',
    'density',
    'components',
    'navigation',
    'reasoning',
  ],
};

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(
        new MorphServiceError(
          'AI workspace planning timed out. Please try again.',
          504,
          'AI_TIMEOUT'
        )
      );
    }, timeoutMs);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

export function parseAndValidateUIPlan(rawText: string): UIPlan {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(cleaned);
  } catch {
    throw new MorphServiceError(
      'AI returned a malformed response that could not be parsed.',
      502,
      'INVALID_AI_RESPONSE'
    );
  }

  const result = UIPlanSchema.safeParse(parsedJson);
  if (!result.success) {
    throw new MorphServiceError(
      'AI returned a workspace plan that failed schema validation.',
      502,
      'INVALID_AI_RESPONSE'
    );
  }

  return result.data;
}

export function createGeminiPlanGenerator(
  apiKey: string,
  model: string
): RawPlanGenerator {
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  return async (query: string): Promise<string> => {
    const response = await ai.models.generateContent({
      model,
      contents: `User workspace command: "${query}"`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: UI_PLAN_RESPONSE_SCHEMA,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    const text = response.text;
    if (!text || !text.trim()) {
      throw new MorphServiceError(
        'AI returned an empty workspace plan.',
        502,
        'INVALID_AI_RESPONSE'
      );
    }
    return text;
  };
}

export interface GenerateUIPlanOptions {
  apiKey?: string;
  model?: string;
  timeoutMs?: number;
  rawGenerator?: RawPlanGenerator;
}

export async function generateValidatedUIPlan(
  query: string,
  options: GenerateUIPlanOptions = {}
): Promise<UIPlan> {
  const config = loadServerConfig();
  const timeoutMs = options.timeoutMs ?? config.requestTimeoutMs;

  let generator = options.rawGenerator;
  if (!generator) {
    const apiKey = options.apiKey !== undefined ? options.apiKey : config.geminiApiKey;
    if (!apiKey) {
      throw new MorphServiceError(
        'Gemini API key is not configured on the server.',
        503,
        'MISSING_API_KEY'
      );
    }
    const model = options.model ?? config.geminiModel;
    generator = createGeminiPlanGenerator(apiKey, model);
  }

  try {
    const rawText = await withTimeout(generator(query), timeoutMs);
    return parseAndValidateUIPlan(rawText);
  } catch (err) {
    if (err instanceof MorphServiceError) {
      throw err;
    }
    console.error('[Gemini upstream error]', err);
    throw new MorphServiceError(
      'Unable to reach Gemini AI service. Safe fallback can be used.',
      502,
      'AI_UPSTREAM_ERROR'
    );
  }
}
