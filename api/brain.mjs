// Ollo's brain on your own site: passes a conversation to Claude and streams the words back.
// Settings (Vercel > Project > Settings > Environment Variables):
//   ANTHROPIC_API_KEY  key from the Claude Console (stays on the server)
//   OLLO_PASSCODE      a long passphrase; without it anyone who finds the site could spend your credit
//   OLLO_MODEL         optional, default claude-haiku-5-5 (the fastest)
import { createHash, timingSafeEqual } from 'node:crypto';

const same = (a, b) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
const API = process.env.OLLO_API_URL || 'https://api.anthropic.com/v1/messages';

export default async function handler(req, res) {
  const key = process.env.ANTHROPIC_API_KEY, pass = process.env.OLLO_PASSCODE;
  const fail = (status, code) => { res.statusCode = status; res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ code })); };
  res.setHeader('cache-control', 'no-store');
  if (req.method === 'GET') { res.setHeader('content-type', 'application/json'); return res.end(JSON.stringify({ ready: !!(key && pass) })); }
  if (req.method !== 'POST') return fail(405, 'method');
  if (!key || !pass) return fail(503, 'not_set_up');
  let given = ''; try { given = decodeURIComponent(String(req.headers['x-ollo-passcode'] || '')); } catch {}
  if (!same(given, pass)) { await new Promise(r => setTimeout(r, 800)); return fail(401, 'passcode'); }

  const b = req.body && typeof req.body === 'object' ? req.body : {};
  const system = typeof b.system === 'string' ? b.system.slice(0, 8000) : '';
  const messages = (Array.isArray(b.messages) ? b.messages : []).slice(-24)
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== 'user') return fail(400, 'empty');

  const ctl = new AbortController();
  res.on('close', () => ctl.abort());                       // the person interrupted: stop paying for words nobody hears
  try {
    const up = await fetch(API, {
      method: 'POST', signal: ctl.signal,
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.OLLO_MODEL || 'claude-haiku-5-5', max_tokens: 400, stream: true,
        thinking: { type: 'disabled' }, output_config: { effort: 'low' }, system, messages }),
    });
    if (!up.ok) {
      console.error('Claude API', up.status, (await up.text()).slice(0, 500));
      return fail(up.status === 429 || up.status === 529 ? 429 : 502, up.status === 401 ? 'bad_key' : up.status === 429 || up.status === 529 ? 'rate_limited' : 'upstream');
    }
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    const dec = new TextDecoder(); let buf = '';
    for await (const chunk of up.body) {
      buf += dec.decode(chunk, { stream: true });
      let i; while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(line.slice(5)); } catch { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') res.write(ev.delta.text);
        if (ev.type === 'error') { console.error('Claude stream', line.slice(0, 300)); }
      }
    }
    res.end();
  } catch (err) {
    if (ctl.signal.aborted) return;
    console.error(err); if (res.headersSent) res.end(); else fail(502, 'upstream');
  }
}
