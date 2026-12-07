import express, { Express, NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import {
  MorphApiErrorResponse,
  MorphApiSuccessResponse,
  MorphRequestSchema,
} from '../src/shared/uiPlan';
import {
  generateValidatedUIPlan,
  GenerateUIPlanOptions,
  MorphServiceError,
} from './geminiService';

export interface CreateAppOptions {
  geminiOptions?: GenerateUIPlanOptions;
  serveStaticDist?: boolean;
}

export function createApp(options: CreateAppOptions = {}): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  });

  app.post('/api/morph', async (req: Request, res: Response) => {
    const parsedInput = MorphRequestSchema.safeParse(req.body);
    if (!parsedInput.success) {
      const firstIssue =
        parsedInput.error.issues[0]?.message ?? 'Invalid workspace command payload.';
      const payload: MorphApiErrorResponse = {
        error: firstIssue,
        code: 'INVALID_INPUT',
      };
      res.status(400).json(payload);
      return;
    }

    try {
      const plan = await generateValidatedUIPlan(
        parsedInput.data.query,
        options.geminiOptions
      );
      const responsePayload: MorphApiSuccessResponse = {
        plan,
        source: 'gemini',
      };
      res.status(200).json(responsePayload);
    } catch (err) {
      if (err instanceof MorphServiceError) {
        const payload: MorphApiErrorResponse = {
          error: err.message,
          code: err.code,
        };
        res.status(err.statusCode).json(payload);
        return;
      }

      console.error('[MORPH] Unexpected error:', err);
      const payload: MorphApiErrorResponse = {
        error: 'Unexpected error while adapting workspace.',
        code: 'AI_UPSTREAM_ERROR',
      };
      res.status(502).json(payload);
    }
  });

  // Handle malformed JSON request bodies cleanly without leaking internals.
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
      const payload: MorphApiErrorResponse = {
        error: 'Malformed JSON request body.',
        code: 'INVALID_INPUT',
      };
      res.status(400).json(payload);
      return;
    }
    next(err);
  });

  if (options.serveStaticDist) {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  return app;
}
