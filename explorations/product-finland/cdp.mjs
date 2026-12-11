// Minimal CDP driver: node cdp.mjs  → runs checks on the Finland page, saves screenshots
import fs from 'fs';
const OUT = '/private/tmp/claude-502/s/204228882447/scratchpad/fi/shots/';
const URL = process.env.PAGE_URL || 'file:///Users/felipe.castro/ufs-design-system/handover/v2/template-product-finland.html';
const ver = await (await fetch('http://localhost:9333/json/new?about:blank', { method: 'PUT' })).json();
const ws = new WebSocket(ver.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}; const errs = [];
ws.onmessage = e => { const m = JSON.parse(e.data);
  if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; }
  if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errs.push('console: ' + m.params.args.map(a => a.value || a.description).join(' '));
};
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); return r.result.exceptionDetails ? 'EXC ' + r.result.exceptionDetails.exception?.description : r.result.result.value; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shot = async (name, clip) => { const r = await send('Page.captureScreenshot', clip ? { format: 'png', clip: { ...clip, scale: 1 } } : { format: 'png' }); fs.writeFileSync(OUT + name + '.png', Buffer.from(r.result.data, 'base64')); };
await send('Runtime.enable'); await send('Page.enable');
const size = async (w, h, mobile) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!mobile });
const steps = JSON.parse(process.argv[2] || '[]');
for (const s of steps) {
  if (s.size) await size(...s.size);
  if (s.go) { await send('Page.navigate', { url: URL + (s.go === true ? '' : s.go) }); await wait(2500); }
  if (s.js) console.log((s.label || 'js') + ':', JSON.stringify(await ev(s.js)));
  if (s.wait) await wait(s.wait);
  if (s.shot) await shot(s.shot, s.clip);
}
console.log('ERRORS:', JSON.stringify(errs, null, 1));
ws.close(); process.exit(0);
