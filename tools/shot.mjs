/* Screenshot a page with headless Chrome, for comparing the old site (localhost:5188) with this one (localhost:3000).
   node tools/shot.mjs <url> <out.jpg> [width=1440] [height=900] [mode]
   mode: a number = scroll to that y first; "full" = the whole page as one tall picture (capped at 16000 px); default = first screen.
   Also prints console errors from the page. One Chrome at a time: this machine has little free memory. */
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, W = '1440', H = '900', mode = ''] = process.argv.slice(2);
if (!url || !out) { console.log('usage: node tools/shot.mjs <url> <out.jpg> [width] [height] [scrollY|full]'); process.exit(1); }
const CH = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'];
const exe = CH.find(p => existsSync(p)) || CH[0];
const prof = mkdtempSync(join(tmpdir(), 'shot-'));
const port = 9300 + Math.floor(Math.random() * 500);
const ch = spawn(exe, [`--remote-debugging-port=${port}`, '--headless=new', `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', '--mute-audio', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const done = code => { try { ch.kill(); } catch {} setTimeout(() => { try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(code); }, 600); };
setTimeout(() => { console.log('timed out'); done(1); }, 90000);

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const wait = new Map(), errs = [];
const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
for (let k = 0; k < 40; k++) {
  try { const t = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const p = t.find(x => x.type === 'page'); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch {}
  await sleep(250);
}
if (!ws) { console.log('chrome did not start'); done(1); }
await new Promise(r => ws.addEventListener('open', r));
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { wait.get(m.id)(m.result || m); wait.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errs.push(m.params.args.map(a => a.value || a.description).join(' ')); });
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 1, mobile: +W < 600 });
await send('Page.navigate', { url });
await sleep(6000);
const ev = async x => (await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })).result?.value;
let clip;
if (mode === 'full') {
  const h = Math.min(16000, await ev('document.documentElement.scrollHeight'));
  /* walk down the page so lazy images and reveal animations run, then back to the top */
  for (let y = 0; y < h; y += +H * .8) { await ev(`scrollTo(0,${y})`); await sleep(260); }
  await ev('scrollTo(0,0)'); await sleep(1200);
  await send('Emulation.setDeviceMetricsOverride', { width: +W, height: h, deviceScaleFactor: 1, mobile: +W < 600 });
  await sleep(1500);
} else if (mode) { await ev(`(window.__lenis ? window.__lenis.scrollTo(${+mode}, { immediate: true }) : scrollTo(0, ${+mode}))`); await sleep(1800); }
const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80, ...(clip ? { clip } : {}) });
writeFileSync(out, Buffer.from(r.data, 'base64'));
console.log('saved', out, errs.length ? '\nconsole errors:\n' + errs.slice(0, 10).join('\n') : '(no console errors)');
done(0);
