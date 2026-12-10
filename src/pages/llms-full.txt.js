import { llmsTxt } from '../lib/llms.js';

export function GET() {
  return new Response(llmsTxt('es', true), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
