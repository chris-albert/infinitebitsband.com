// Renders the press one-sheet PDF from lib/content.ts so it never drifts from /press.
// Run: node scripts/one-sheet/build.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'one-sheet-'));

// Transpile content.ts to CommonJS and load it.
const src = fs.readFileSync(path.join(root, 'lib/content.ts'), 'utf8');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.writeFileSync(path.join(tmp, 'content.cjs'), js);
const { BAND, PRESS } = createRequire(import.meta.url)(path.join(tmp, 'content.cjs'));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pub = p => `file://${path.join(root, 'public', p)}`;
const bare = u => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
const ig = BAND.socials.find(s => s.name === 'instagram');
const streaming = BAND.socials.filter(s => s.name !== 'instagram');
const venues = [...new Set(BAND.shows.past.map(s => s.venue))];
const lead = PRESS.photos[0];
const second = PRESS.photos[1];

const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>Infinite Bits · One-Sheet</title>
<style>
  @page { size: Letter portrait; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 816px; height: 1056px; background: #fff; overflow: hidden; }
  body { font-family: Helvetica, Arial, sans-serif; color: #1a1d22; font-size: 11px; line-height: 1.55; position: relative; }
  a { color: inherit; text-decoration: none; }
  .top { background: #0e1014; color: #e8e6e1; padding: 30px 44px 24px; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; }
  .top img { width: 330px; height: auto; display: block; }
  .top .k { font-size: 8.5px; letter-spacing: 0.3em; color: #8a929e; margin-top: 12px; }
  .top .r { text-align: right; font-size: 10.5px; line-height: 1.7; color: #c9cdd3; }
  .top .r b { color: #fff; font-weight: normal; }
  .top .r .o { color: #7ec8e3; }
  .body { padding: 22px 44px 0; display: grid; grid-template-columns: 1fr 268px; gap: 26px; }
  h3 { font-size: 9px; letter-spacing: 0.3em; color: #e2731f; margin: 0 0 6px; }
  .sec + .sec { margin-top: 16px; }
  p { font-size: 11px; margin-bottom: 8px; }
  p.lede { font-size: 13.5px; line-height: 1.5; font-weight: bold; color: #0e1014; }
  .chips { display: flex; flex-wrap: wrap; gap: 5px; }
  .chip { border: 1px solid #c9cdd3; padding: 4px 8px; font-size: 9.5px; letter-spacing: 0.08em; }
  .photo { border: 1px solid #c9cdd3; }
  .photo img { width: 100%; display: block; }
  .photo.crop img { height: 118px; object-fit: cover; object-position: 50% 35%; }
  .photo .cap { font-size: 8px; letter-spacing: 0.15em; color: #666; padding: 5px 8px; border-top: 1px solid #c9cdd3; }
  .facts { border: 1px solid #c9cdd3; }
  .fact { display: grid; grid-template-columns: 78px 1fr; gap: 8px; padding: 7px 10px; border-bottom: 1px solid #e3e5e9; font-size: 10px; }
  .fact:last-child { border-bottom: 0; }
  .fact .k { font-size: 8px; letter-spacing: 0.25em; color: #666; padding-top: 2px; }
  .shows .s { margin-bottom: 7px; }
  .shows .d { font-size: 8.5px; letter-spacing: 0.15em; color: #e2731f; }
  .shows .d b { color: #1a1d22; }
  .shows p { font-size: 9.5px; margin: 1px 0 0; }
  .venues { font-size: 9.5px; color: #333; }
  .foot { position: absolute; left: 44px; right: 44px; bottom: 22px; border-top: 2px solid #0e1014; padding-top: 10px; display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; }
  .foot .links { flex: 1; min-width: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 4px 18px; font-size: 9px; word-break: break-all; }
  .foot .links b { letter-spacing: 0.15em; font-size: 8px; color: #666; margin-right: 6px; }
  .foot .more { flex: 0 0 200px; text-align: right; font-size: 9.5px; line-height: 1.6; }
  .foot .more b { font-size: 8px; letter-spacing: 0.3em; color: #e2731f; display: block; }
</style></head><body>

<div class="top">
  <div>
    <img src="${pub('images/wordmark-keyed.png')}" alt="Infinite Bits">
    <div class="k">ELECTRONIC PRESS KIT &nbsp;·&nbsp; ${esc(BAND.origin)}</div>
  </div>
  <div class="r">
    <b>${esc(BAND.booking)}</b><br>
    ${esc(bare('https://infinitebitsband.com/'))}<br>
    <span class="o">${esc(ig.handle)}</span>
  </div>
</div>

<div class="body">
  <div>
    <div class="sec">
      <p class="lede">${esc(PRESS.shortBio)}</p>
    </div>
    <div class="sec">
      <h3>BIOGRAPHY</h3>
      ${PRESS.longBio.map(x => `<p>${esc(x)}</p>`).join('')}
    </div>
    <div class="sec">
      <h3>FOR FANS OF</h3>
      <div class="chips">${PRESS.forFansOf.map(a => `<span class="chip">${esc(a)}</span>`).join('')}</div>
    </div>
    <div class="sec">
      <h3>LIVE, NOT PLAYBACK</h3>
      <p>${esc(PRESS.stage.live)}</p>
    </div>
    <div class="sec shows">
      <h3>RECENT SHOWS</h3>
      ${PRESS.recentShows.map(s => `<div class="s"><div class="d">${esc(s.date)} · <b>${esc(s.venue)}</b> · ${esc(s.city)}</div><p>${esc(s.blurb)}</p></div>`).join('')}
    </div>
  </div>

  <div>
    <div class="photo">
      <img src="${pub('press/' + lead.file + '-web.jpg')}" alt="${esc(lead.alt)}">
      <div class="cap">${esc(lead.alt.toUpperCase())}</div>
    </div>
    <div class="sec facts">
      <div class="fact"><div class="k">MEMBERS</div><div>Nick Magarian · Chris Albert</div></div>
      <div class="fact"><div class="k">EST</div><div>2022 · ${esc(BAND.origin)}</div></div>
      <div class="fact"><div class="k">RELEASES</div><div>${esc(BAND.lp.title)} · LP · ${esc(BAND.lp.year)} · ${BAND.lp.tracks.length} tracks · ${esc(BAND.lp.runtime)}<br>Infinite Bits · EP · 2023</div></div>
      <div class="fact"><div class="k">SET</div><div>${esc(PRESS.stage.setLength)}</div></div>
      <div class="fact"><div class="k">CHANGEOVER</div><div>${esc(PRESS.stage.changeover)}</div></div>
      <div class="fact"><div class="k">TECH</div><div>Self-mixed, two performers, IEMs. House provides one stereo XLR pair and one power drop. Full stage plot and input list in the online kit.</div></div>
    </div>
    <div class="sec">
      <h3>VENUES PLAYED · ${BAND.shows.past.length} SHOWS</h3>
      <div class="venues">${venues.map(esc).join(' · ')}</div>
    </div>
    <div class="sec photo crop">
      <img src="${pub('press/' + second.file + '-web.jpg')}" alt="${esc(second.alt)}">
      <div class="cap">${esc(second.alt.toUpperCase())}</div>
    </div>
  </div>
</div>

<div class="foot">
  <div class="links">
    ${streaming.map(s => `<div><b>${esc(s.name.toUpperCase())}</b>${esc(bare(s.url))}</div>`).join('')}
  </div>
  <div class="more">
    <b>FULL KIT ONLINE</b>
    infinitebitsband.com/press<br>
    Photos · stage plot · video · downloads
  </div>
</div>

</body></html>`;

const htmlPath = path.join(tmp, 'one-sheet.html');
fs.writeFileSync(htmlPath, html);
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const out = path.join(root, 'public/press/infinite-bits-one-sheet.pdf');
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, `file://${htmlPath}`], { stdio: 'ignore' });
const png = path.join(tmp, 'one-sheet.png');
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=816,1056', '--force-device-scale-factor=2', `--screenshot=${png}`, `file://${htmlPath}`], { stdio: 'ignore' });
const preview = process.argv[2];
if (preview) fs.copyFileSync(png, preview);
console.log('wrote', out, fs.statSync(out).size, 'bytes');
