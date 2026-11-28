/**
 * Cloudflare Workers entry point (Workers + static assets).
 * /api/* is handled by the API router; everything else is the built site in ./dist.
 */
import { onRequest } from './api/[[path]]';

interface Env { ASSETS: Fetcher; [k: string]: unknown }

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const context = {
        request, env, params: {}, data: {}, functionPath: url.pathname,
        waitUntil: ctx.waitUntil.bind(ctx), passThroughOnException: () => {}, next: () => env.ASSETS.fetch(request),
      };
      return (onRequest as unknown as (c: unknown) => Promise<Response>)(context);
    }
    return env.ASSETS.fetch(request);
  },
};
