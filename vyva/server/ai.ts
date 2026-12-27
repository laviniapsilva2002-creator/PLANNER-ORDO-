import Anthropic from '@anthropic-ai/sdk';
import { betaZodTool } from '@anthropic-ai/sdk/helpers/beta/zod';
import type { Config } from './config';
import { allowed, contextLine, reportPrompt, systemPrompt, TOOL_STATUS, TRUSTED, type Proposal } from '../shared/ai';
import type { Full } from '../shared/store';
export type Ev = { t: 'text'; v: string } | { t: 'status'; v: string } | { t: 'proposal'; v: Proposal } | { t: 'sources'; v: { title: string; url: string }[] } | { t: 'done' } | { t: 'error'; v: string };
export type Turn = { role: 'user' | 'assistant'; text: string };
const clean = (o: unknown) => JSON.stringify(o).slice(0, 24000);
export function makeAi(cfg: Config) {
  const client = cfg.anthropicKey ? new Anthropic({ apiKey: cfg.anthropicKey, baseURL: cfg.anthropicBase, maxRetries: 2 }) : null;
  async function run(o: { store: Full; today: string; hour: number; turns: Turn[]; web: boolean; tools: boolean; signal: AbortSignal; emit: (e: Ev) => void }) {
    if (!client) throw new Error('sem chave'); const { emit } = o;
    const tools = o.tools ? allowed(o.store).map((t) => betaZodTool({ name: t.name, description: t.description, inputSchema: t.schema, eager_input_streaming: true, run: async (i: any) => { emit({ t: 'status', v: TOOL_STATUS[t.name] ?? 'Consultando seus dados' }); try { return clean(t.run(i, { store: o.store, today: o.today, onProposal: (v) => emit({ t: 'proposal', v }) })); } catch (e) { return clean({ erro: e instanceof Error ? e.message : 'falha' }); } } })) : [];
    /* só o texto das conversas anteriores é reenviado; instruções fixas primeiro, contexto do dia no fim */
    const turns = o.turns.slice(-20); while (turns.length && turns[0]!.role !== 'user') turns.shift();
    const messages = turns.map((m, i) => ({ role: m.role, content: i === turns.length - 1 ? `<contexto>${contextLine(o.today, o.hour)}</contexto>\n\n${m.text}` : m.text }));
    const src = new Map<string, string>();
    const runner = client.beta.messages.toolRunner({
      model: cfg.model, max_tokens: 16000, stream: true, thread: false, max_iterations: 10, system: [{ type: 'text', text: systemPrompt(o.web), cache_control: { type: 'ephemeral' } }], output_config: { effort: cfg.effort },
      betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', messages, tools: [...tools, ...(o.web ? [{ type: 'web_search_20260318' as const, name: 'web_search' as const, max_uses: 4, allowed_domains: TRUSTED }] : [])],
    }, { signal: o.signal });
    let any = false;
    for await (const stream of runner) {
      for await (const ev of stream) {
        if (ev.type === 'content_block_start' && ev.content_block.type === 'server_tool_use') emit({ t: 'status', v: TOOL_STATUS.web_search! });
        if (ev.type === 'content_block_start' && ev.content_block.type === 'text' && any) emit({ t: 'text', v: '\n\n' });
        if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') { any = true; emit({ t: 'text', v: ev.delta.text }); }
      }
      const m = await stream.finalMessage();
      for (const b of m.content) if (b.type === 'text') for (const c of b.citations ?? []) if (c.type === 'web_search_result_location' && /^https?:/.test(c.url)) src.set(c.url, c.title ?? c.url);
      if (m.stop_reason === 'refusal') { emit({ t: 'error', v: 'A IA não pôde responder a esse pedido. Tente reformular ou procure um profissional.' }); return; }
      const call = m.content.some((b) => b.type === 'tool_use');
      if (call && m.stop_reason !== 'tool_use' && m.stop_reason !== 'pause_turn') break;
      if (m.stop_reason === 'max_tokens') emit({ t: 'text', v: '\n\n_(Resposta interrompida pelo limite de tamanho. Peça para continuar.)_' });
    }
    if (src.size) emit({ t: 'sources', v: [...src].map(([url, title]) => ({ url, title })) });
    if (!any) emit({ t: 'error', v: 'A IA não devolveu texto. Tente de novo.' }); else emit({ t: 'done' });
  }
  return { ready: !!client, chat: run, report: (store: Full, from: string, to: string, o: { today: string; hour: number; signal: AbortSignal; emit: (e: Ev) => void }) => run({ ...o, store, web: false, tools: false, turns: [{ role: 'user', text: reportPrompt(store, from, to) }] }) };
}
/** Mensagens para a pessoa; o detalhe técnico fica só no log do servidor. */
export function aiError(e: unknown): string {
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return 'A chave da Anthropic no servidor foi recusada. Confira ANTHROPIC_API_KEY.';
  if (e instanceof Anthropic.RateLimitError) return 'Muitas perguntas ao mesmo tempo. Aguarde um minuto e tente de novo.';
  if (e instanceof Anthropic.NotFoundError || e instanceof Anthropic.BadRequestError) return 'A API recusou o pedido. Confira ANTHROPIC_MODEL e os créditos da conta.';
  if (e instanceof Anthropic.APIConnectionError) return 'Não foi possível falar com a Anthropic agora. Tente de novo.';
  if (e instanceof Anthropic.APIError) return 'O serviço de IA está instável. Tente de novo em instantes.';
  return 'Algo falhou ao responder. Tente de novo.';
}
