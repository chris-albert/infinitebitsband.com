import React from 'react';
import Head from 'next/head';
import { BAND, PRESS } from '../lib/content';

const accent = '#7ec8e3';

const streaming = BAND.socials.filter(s => s.name !== 'instagram');

export default function PressPage() {
  const css = `
    .p-root { --bg: #07080a; --panel: #0e1014; --fg: #e8e6e1; --dim: #7a7872; --line: rgba(255,255,255,0.08);
      background: var(--bg); color: var(--fg); font-family: 'JetBrains Mono', ui-monospace, monospace;
      width: 100%; min-height: 100vh; font-size: 13px; padding: 16px;
    }
    .p-root a { color: inherit; }
    .p-rack { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px; max-width: 1200px; margin: 0 auto; }
    .p-panel { background: var(--panel); border: 1px solid var(--line); display: flex; flex-direction: column; grid-column: span 12; min-width: 0; }
    .p-bar { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px;
      border-bottom: 1px solid var(--line); font-size: 9px; letter-spacing: 0.28em; color: var(--dim);
      background: rgba(255,255,255,0.02);
    }
    .p-bar .id { color: var(--fg); }
    .p-body { padding: 22px; }

    .p-head .p-body { display: flex; flex-direction: column; gap: 18px; align-items: flex-start; }
    .p-head img { width: 100%; max-width: 560px; height: auto; }
    .p-head .h { font-family: 'Orbitron', monospace; font-size: 26px; font-weight: 600; letter-spacing: 0.05em; }
    .p-head .meta { display: flex; flex-wrap: wrap; gap: 8px; font-size: 10px; letter-spacing: 0.15em; }
    .p-head .meta div { padding: 10px; min-width: 0; overflow-wrap: anywhere; background: rgba(255,255,255,0.02); border: 1px solid var(--line); }
    .p-head .meta .k { color: var(--dim); font-size: 9px; letter-spacing: 0.3em; display: block; margin-bottom: 3px; }
    .p-head .dl { display: flex; flex-wrap: wrap; gap: 8px; }
    .p-head .dl a { font-size: 11px; letter-spacing: 0.2em; padding: 12px 16px; border: 1px solid ${accent}; color: ${accent}; text-decoration: none; transition: all 200ms; }
    .p-head .dl a:hover { background: ${accent}; color: var(--bg); }

    .p-bio .lbl { font-size: 9px; letter-spacing: 0.3em; color: ${accent}; margin-bottom: 10px; }
    .p-bio p { font-size: 13px; line-height: 1.75; margin-bottom: 14px; max-width: 760px; }
    .p-bio .block + .block { margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--line); }
    .p-bio .ffo { display: flex; flex-wrap: wrap; gap: 8px; }
    .p-bio .ffo span { font-size: 11px; letter-spacing: 0.15em; padding: 8px 12px; border: 1px solid var(--line); background: rgba(255,255,255,0.02); }

    .p-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; align-items: start; }
    .p-photo { border: 1px solid var(--line); background: #000; display: flex; flex-direction: column; }
    .p-grid .p-photo.tall { grid-row: span 2; }
    .p-photo img { width: 100%; height: auto; display: block; }
    .p-photo .cap { display: flex; justify-content: space-between; align-items: center; gap: 12px;
      padding: 10px 12px; font-size: 10px; letter-spacing: 0.12em; color: var(--dim); border-top: 1px solid var(--line);
    }
    .p-photo .cap a { color: var(--fg); text-decoration: none; border: 1px solid var(--line); padding: 6px 10px; white-space: nowrap; transition: all 200ms; }
    .p-photo .cap a:hover { border-color: ${accent}; color: ${accent}; }

    .p-art { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; align-items: start; }
    .p-art .p-photo img { object-fit: contain; aspect-ratio: 1; padding: 12px; }
    .p-art .p-photo.wide img { aspect-ratio: auto; }

    .p-links { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: var(--line); }
    .p-link { background: var(--panel); padding: 18px; display: flex; justify-content: space-between; align-items: center;
      text-decoration: none; font-size: 11px; letter-spacing: 0.2em; transition: background 200ms;
    }
    .p-link:hover { background: rgba(255,255,255,0.04); color: ${accent}; }
    .p-link .u { color: var(--dim); font-size: 9px; letter-spacing: 0.05em; margin-top: 4px; word-break: break-all; }

    .p-recent { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 22px; }
    .p-recent-show { padding: 14px 16px; border: 1px solid var(--line); background: rgba(255,255,255,0.02); }
    .p-recent-show .d { font-size: 10px; letter-spacing: 0.15em; color: ${accent}; margin-bottom: 8px; }
    .p-recent-show .d .v { color: var(--fg); }
    .p-recent-show p { font-size: 12px; line-height: 1.7; }
    .p-body > .lbl { font-size: 9px; letter-spacing: 0.3em; color: ${accent}; margin-bottom: 10px; }
    .p-shows { display: grid; grid-template-columns: 110px 1fr 1fr; gap: 14px; padding: 7px 0; font-size: 11px;
      color: var(--dim); border-bottom: 1px solid var(--line);
    }
    .p-shows:last-child { border-bottom: 0; }
    .p-shows .v { color: var(--fg); }

    .p-stage { display: grid; grid-template-columns: 3fr 2fr; gap: 12px; align-items: start; }
    .p-stage .lbl { font-size: 9px; letter-spacing: 0.3em; color: ${accent}; margin-bottom: 10px; }
    .p-stage ul { list-style: none; margin-bottom: 18px; }
    .p-stage li { font-size: 12px; line-height: 1.7; padding-left: 14px; position: relative; }
    .p-stage li::before { content: '▸'; position: absolute; left: 0; color: var(--dim); }
    .p-stage p { font-size: 12px; line-height: 1.7; color: var(--fg); margin-bottom: 18px; }

    .p-video { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .p-video { grid-auto-flow: dense; }
    .p-video iframe { width: 100%; aspect-ratio: 16 / 9; border: 1px solid var(--line); display: block; }
    .p-video iframe.vertical { aspect-ratio: 9 / 16; max-width: 340px; }

    .p-foot { grid-column: span 12; padding: 32px 16px 16px; display: flex; justify-content: space-between;
      font-size: 10px; letter-spacing: 0.22em; color: var(--dim);
    }

    @media (max-width: 767px) {
      .p-root { padding: 6px; font-size: 12px; }
      .p-rack { gap: 6px; }
      .p-body { padding: 14px; }
      .p-bar { padding: 6px 8px; font-size: 7px; letter-spacing: 0.15em; }
      .p-head .h { font-size: 20px; }
      .p-grid, .p-video, .p-stage, .p-recent { grid-template-columns: 1fr; }
      .p-grid .p-photo.tall { grid-row: auto; }
      .p-art, .p-links { grid-template-columns: 1fr; }
      .p-shows { grid-template-columns: 90px 1fr; }
      .p-shows .c { display: none; }
      .p-foot { flex-direction: column; gap: 8px; align-items: center; text-align: center; padding: 20px 12px 12px; font-size: 9px; }
    }
  `;

  const dims = (w: number, h: number) => `${w}×${h}`;

  return (
    <div className="p-root">
      <Head>
        <title>INFINITE BITS · PRESS KIT</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="p-rack">

        <div className="p-panel p-head">
          <div className="p-bar"><div><span className="id">{"EPK·00"}</span> {"·"} ELECTRONIC PRESS KIT</div><div>{BAND.origin}</div></div>
          <div className="p-body">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/wordmark-keyed.png" alt="INFINITE BITS" />
            <div className="h">Press kit.</div>
            <div className="meta">
              <div><span className="k">BOOKING</span><a href={`mailto:${BAND.booking}`}>{BAND.booking}</a></div>
              <div><span className="k">WEB</span><a href="https://infinitebitsband.com/">infinitebitsband.com</a></div>
              <div><span className="k">INSTAGRAM</span><a href={BAND.socials[0].url} target="_blank" rel="noreferrer">{BAND.socials[0].handle}</a></div>
              <div><span className="k">MEMBERS</span>Nick Magarian {"·"} Chris Albert</div>
              <div><span className="k">EST</span>2022</div>
            </div>
            <div className="dl">
              <a href="/press/infinite-bits-one-sheet.pdf" download>ONE-SHEET PDF {"↓"}</a>
              <a href={PRESS.stage.plotPdf} download>STAGE PLOT PDF {"↓"}</a>
            </div>
          </div>
        </div>

        <div className="p-panel p-bio">
          <div className="p-bar"><div><span className="id">{"EPK·01"}</span> {"·"} BIOGRAPHY</div><div>SHORT / LONG</div></div>
          <div className="p-body">
            <div className="block">
              <div className="lbl">SHORT BIO</div>
              <p>{PRESS.shortBio}</p>
            </div>
            <div className="block">
              <div className="lbl">LONG BIO</div>
              {PRESS.longBio.map((para, i) => <p key={i}>{para}</p>)}
            </div>
            <div className="block">
              <div className="lbl">FOR FANS OF</div>
              <div className="ffo">{PRESS.forFansOf.map(a => <span key={a}>{a}</span>)}</div>
            </div>
          </div>
        </div>

        <div className="p-panel">
          <div className="p-bar"><div><span className="id">{"EPK·02"}</span> {"·"} PHOTOS</div><div>{PRESS.photos.length} FILES {"·"} CLICK TO DOWNLOAD FULL-RES</div></div>
          <div className="p-body">
            <div className="p-grid">
              {PRESS.photos.map(p => (
                <div className={`p-photo${p.h > p.w ? ' tall' : ''}`} key={p.file}>
                  <a href={`/press/${p.file}.jpg`} download>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/press/${p.file}-web.jpg`} alt={p.alt} loading="lazy" />
                  </a>
                  <div className="cap">
                    <span>{p.alt.toUpperCase()}</span>
                    <a href={`/press/${p.file}.jpg`} download>{dims(p.w, p.h)} JPG {"↓"}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-panel">
          <div className="p-bar"><div><span className="id">{"EPK·03"}</span> {"·"} LOGO + ARTWORK</div><div>PNG / JPG</div></div>
          <div className="p-body">
            <div className="p-art">
              <div className="p-photo wide">
                <a href="/images/wordmark-keyed.png" download>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/wordmark-keyed.png" alt="Infinite Bits wordmark" />
                </a>
                <div className="cap"><span>WORDMARK (TRANSPARENT)</span><a href="/images/wordmark-keyed.png" download>3600×600 PNG {"↓"}</a></div>
              </div>
              <div className="p-photo">
                <a href={BAND.lp.cover} download>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={BAND.lp.cover} alt={`${BAND.lp.title} cover`} />
                </a>
                <div className="cap"><span>{BAND.lp.title} {"·"} LP {BAND.lp.year}</span><a href={BAND.lp.cover} download>3000×3000 JPG {"↓"}</a></div>
              </div>
              <div className="p-photo">
                <a href="/images/infinite-bits-ep-cover.jpg" download>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/infinite-bits-ep-cover.jpg" alt="Infinite Bits EP cover" />
                </a>
                <div className="cap"><span>INFINITE BITS {"·"} EP 2023</span><a href="/images/infinite-bits-ep-cover.jpg" download>2700×2700 JPG {"↓"}</a></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-panel">
          <div className="p-bar"><div><span className="id">{"EPK·04"}</span> {"·"} STAGE PLOT + TECH</div><div>2 PERFORMERS {"·"} 100% LIVE {"·"} SELF-MIXED {"·"} 2 INPUTS</div></div>
          <div className="p-body">
            <div className="p-stage">
              <div className="p-photo">
                <a href={PRESS.stage.plotPdf} download>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PRESS.stage.plotImg} alt="Infinite Bits stage plot" loading="lazy" />
                </a>
                <div className="cap"><span>STAGE PLOT</span><a href={PRESS.stage.plotPdf} download>PDF {"↓"}</a></div>
              </div>
              <div>
                <div className="lbl">LIVE, NOT PLAYBACK</div>
                <p>{PRESS.stage.live}</p>
                <div className="lbl">WE BRING</div>
                <ul>{PRESS.stage.gear.map(g => <li key={g}>{g}</li>)}</ul>
                <div className="lbl">TO THE HOUSE</div>
                <p>{PRESS.stage.toHouse}</p>
                <div className="lbl">WE NEED</div>
                <p>{PRESS.stage.power}</p>
                <div className="lbl">NOT NEEDED</div>
                <p>{PRESS.stage.notNeeded}</p>
                <div className="lbl">SET LENGTH</div>
                <p>{PRESS.stage.setLength}</p>
                <div className="lbl">CHANGEOVER</div>
                <p>{PRESS.stage.changeover}</p>
              </div>
            </div>
          </div>
        </div>

        {PRESS.videos.length > 0 && (
          <div className="p-panel">
            <div className="p-bar"><div><span className="id">{"EPK·05"}</span> {"·"} LIVE VIDEO</div><div>{PRESS.videos.length} CLIPS</div></div>
            <div className="p-body">
              <div className="p-video">
                {PRESS.videos.map(v => (
                  <iframe
                    key={v.id}
                    className={v.vertical ? 'vertical' : undefined}
                    src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="p-panel">
          <div className="p-bar"><div><span className="id">{"EPK·06"}</span> {"·"} LISTEN</div><div>{BAND.lp.title} {"·"} {BAND.lp.tracks.length} TRACKS {"·"} {BAND.lp.runtime}</div></div>
          <div className="p-links">
            {streaming.map(s => (
              <a className="p-link" href={s.url} target="_blank" rel="noreferrer" key={s.name}>
                <div>{s.name.toUpperCase()}<div className="u">{s.url.replace(/^https?:\/\//, '')}</div></div>
                <span>{"↗"}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="p-panel">
          <div className="p-bar"><div><span className="id">{"EPK·07"}</span> {"·"} LIVE HISTORY</div><div>{BAND.shows.past.length} SHOWS {"·"} 100% LIVE</div></div>
          <div className="p-body">
            <div className="p-recent">
              {PRESS.recentShows.map(s => (
                <div className="p-recent-show" key={s.date}>
                  <div className="d">{s.date} {"·"} <span className="v">{s.venue}</span> {"·"} {s.city}</div>
                  <p>{s.blurb}</p>
                </div>
              ))}
            </div>
            <div className="lbl">ALL SHOWS</div>
            {BAND.shows.past.map(s => (
              <div className="p-shows" key={s.date + s.venue}>
                <div>{s.date}</div>
                <div className="v">{s.venue}</div>
                <div className="c">{s.city}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-foot">
          <div>{"© INFINITE BITS · 2026"}</div>
          <div><a href="/" style={{ textDecoration: 'none' }}>{"← INFINITEBITSBAND.COM"}</a></div>
          <div>{"NO COOKIES · NO TRACKING"}</div>
        </div>

      </div>
    </div>
  );
}
