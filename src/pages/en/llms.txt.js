import { llmsTxt } from '../../lib/llms.js';

export function GET() {
  return new Response(llmsTxt('en', false), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
