/* Parts of the Neev case study: the brand, the four characters, the film and the component groups.
   The brand files are Aman's own SVGs, served from /neev/. */
import { useEffect, useRef, useState } from "react";
import { NV } from "../../data/content";
import { Icon } from "../../lib/icons";

/* [file, name, the light from its doorway, used as its ground, line] */
const CHARS = [
  ["round", "Round", "#f1edfe", "The first one, and the mark itself. Near-black, with a lavender door."],
  ["pointed", "Pointed", "#ffe8ce", "A temple roof, in warm orange."],
  ["cusped", "Cusped", "#ffdde3", "Scalloped like a palace arch, in pink."],
  ["stepped", "Stepped", "#c6f0ec", "A stepped gable, in teal."]
] as const;

/* The four characters side by side; used in the hero and on the work tile. */
export function NvCrew({ small = false }: { small?: boolean }) {
  return (
    <div className={`nvc-crew${small ? " small" : ""}`} aria-hidden={small || undefined}>
      {CHARS.map(([k, n], i) => (
        <img key={k} src={`/neev/character-${k}.svg`} alt={small ? "" : `${n} Neev character`} width="152" height="170" loading="lazy" decoding="async" style={{ ["--i" as string]: i }} />
      ))}
    </div>
  );
}

/* The marks, each on the background it is drawn for. */
export function NvBrand() {
  return (
    <div className="nvc-brand">
      <figure className="nvc-b nvc-b-icon">
        <div className="nvc-b-art"><img src="/neev/app-icon.svg" alt="Neev app icon: the white doorway mark on a near-black rounded square." width="160" height="160" /></div>
        <figcaption><h3>App icon</h3><p className="small muted">The mark alone, centred, no words. A square version is there for places that round the corners for you.</p></figcaption>
      </figure>
      <figure className="nvc-b nvc-b-mark">
        <div className="nvc-b-art nvc-b-split">
          <span className="light"><img src="/neev/mark-black.svg" alt="The Neev mark in black." width="120" height="132" /></span>
          <span className="dark"><img src="/neev/mark-white.svg" alt="The Neev mark in white." width="120" height="132" /></span>
        </div>
        <figcaption><h3>Mark</h3><p className="small muted">An arch with a lit doorway. Its eyes are the two e’s from the wordmark, so the mark and the name share their parts.</p></figcaption>
      </figure>
      <figure className="nvc-b nvc-b-word">
        <div className="nvc-b-art nvc-b-split">
          <span className="light"><img src="/neev/wordmark-black.svg" alt="The neev wordmark in black." width="270" height="66" /></span>
          <span className="dark"><img src="/neev/wordmark-white.svg" alt="The neev wordmark in white." width="270" height="66" /></span>
        </div>
        <figcaption><h3>Wordmark</h3><p className="small muted">Built from the same arch, circle and slab as the mark, in lower case. The n is the doorway without its light.</p></figcaption>
      </figure>
      <figure className="nvc-b nvc-b-fav">
        <div className="nvc-b-art">
          {[64, 32, 16].map(px => <span key={px} className="nvc-fav"><img src="/neev/favicon.svg" alt="" width={px} height={px} /><small>{px} px</small></span>)}
          <span className="sr-only">The favicon at 64, 32 and 16 pixels.</span>
        </div>
        <figcaption><h3>Favicon</h3><p className="small muted">The e’s become plain dots, because their crossbars blur away at tab size. The mark sits lower to fill the square.</p></figcaption>
      </figure>
    </div>
  );
}

export function NvCharacters() {
  return (
    <ul className="nvc-chars">
      {CHARS.map(([k, n, c, d]) => (
        <li key={k}>
          <div className="nvc-char-art" style={{ ["--g" as string]: c }}><img src={`/neev/character-${k}.svg`} alt={`The ${n.toLowerCase()} character: the doorway body with a ${n.toLowerCase()} roof and two round eyes.`} width="152" height="170" loading="lazy" /></div>
          <h3>{n}</h3><p className="small muted">{d}</p>
        </li>
      ))}
    </ul>
  );
}

/* The 18-second brand film. It never plays by itself, because it has music. */
export function NvFilm() {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = v.current; if (!el) return;
    const on = () => setPlaying(true), off = () => setPlaying(false);
    el.addEventListener("play", on); el.addEventListener("pause", off); el.addEventListener("ended", off);
    return () => { el.removeEventListener("play", on); el.removeEventListener("pause", off); el.removeEventListener("ended", off); };
  }, []);
  return (
    <figure className="nvc-film">
      <div className="nvc-film-frame">
        <video ref={v} src="/neev/film.mp4" poster="/neev/film-poster.jpg" controls playsInline preload="none" width="1280" height="720"
          aria-label="Neev brand film, 18 seconds, with music" aria-describedby="nvc-film-d" />
        {!playing && (
          <button type="button" className="nvc-film-play" onClick={() => v.current?.play()}>
            <Icon name="play" /><span>Play the film</span><small>18 seconds, with music</small>
          </button>
        )}
      </div>
      <figcaption id="nvc-film-d" className="small muted">
        What happens: the round character looks around, then each of the others walks through its own doorway on its own colour. The film ends on the wordmark, then the mark with its door lit. There is music and no speech.
      </figcaption>
    </figure>
  );
}

/* How the 194 pages split across the 12 groups, largest first. */
export function NvGroups() {
  const max = NV.groups[0][1];
  const total = NV.groups.reduce((a, [, n]) => a + n, 0);
  return (
    <figure className="nvc-groups">
      <ol aria-label={`${total} component pages in ${NV.groups.length} groups`}>
        {NV.groups.map(([g, n], i) => (
          <li key={g} data-top={i === 0 || undefined}>
            <span className="nvc-g-name">{g}</span>
            <span className="nvc-g-bar" aria-hidden="true"><i style={{ width: `${(n / max) * 100}%` }} /></span>
            <span className="nvc-g-n">{n}</span>
          </li>
        ))}
      </ol>
      <figcaption className="small muted">{total} pages in {NV.groups.length} groups, from the Neev site. AI is the largest group, nearly a third of the whole.</figcaption>
    </figure>
  );
}

export function NvInstall() {
  const [copied, setCopied] = useState(false);
  const cmd = "npm install github:amanthakur/Neev";
  return (
    <div className="nvc-install">
      <div className="nvc-code" role="group" aria-label="Install command">
        <code>{cmd}</code>
        <button type="button" className="btn ghost" onClick={() => { navigator.clipboard?.writeText(cmd).then(() => setCopied(true), () => {}); setTimeout(() => setCopied(false), 2000); }}>
          <Icon name={copied ? "check" : "copy"} />{copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="nvc-code nvc-code-block"><code>{`import "neev/styles.css";
import { Button, StatCard } from "neev";`}</code></pre>
      <div className="nvc-links">
        <a className="btn primary" href={NV.url} target="_blank" rel="noreferrer"><Icon name="out" />Open the Neev site<span className="sr-only"> (opens in a new tab)</span></a>
        <a className="btn" href={NV.repo} target="_blank" rel="noreferrer"><Icon name="github" />Code on GitHub<span className="sr-only"> (opens in a new tab)</span></a>
      </div>
    </div>
  );
}
