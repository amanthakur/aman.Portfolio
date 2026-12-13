/* Small shared pieces: pictures, buttons, the dot field and the decoding headline. */
import { useEffect, useRef } from "react";
import { CONFIG } from "../data/content";
import { IMG } from "../data/images";
import { dotField, palette } from "../lib/field";
import { Icon } from "../lib/icons";
import { decode } from "../lib/motion";
import { useThemeKey } from "../lib/theme";
import { useApp } from "../state";

export function Pic({ k, alt = "" }: { k: string; alt?: string }) {
  return <img src={IMG[k]} alt={alt} />;
}

export function AskBtn({ id, text, icon, primary }: { id: string; text: string; icon?: string; primary?: boolean }) {
  const { go } = useApp();
  return (
    <button type="button" className={primary ? "btn primary" : "btn"} data-ask={id} onClick={() => go(id)}>
      {icon && <Icon name={icon} />}{text}
    </button>
  );
}

export function ContactBtn({ subject, text, primary, message }: { subject: string; text: string; primary?: boolean; message?: string }) {
  const { contact } = useApp();
  return (
    <button type="button" className={primary ? "btn primary" : "btn"} data-contact={subject} onClick={() => contact(subject, message)}>
      <Icon name="mail" />{text}
    </button>
  );
}

export function ResumeBtn({ primary }: { primary?: boolean }) {
  return (
    <a className={primary ? "btn primary" : "btn"} href={CONFIG.resume} target="_blank" rel="noopener">
      <Icon name="download" />Download resume
    </a>
  );
}

/* Scattered dots that settle into a shape. Starts when `run` is true, replays when remounted. */
export function DotField({ shape, tone, label, run = true }: { shape: string; tone: string; label?: string; run?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const themeKey = useThemeKey();
  useEffect(() => {
    const canvas = ref.current;
    if (!run || !canvas) return;
    let api: ReturnType<typeof dotField> | null = null, gone = false;
    const start = () => { if (!gone) api = dotField(canvas, shape, palette(tone, canvas)); };
    if (shape === "letter" && document.fonts) document.fonts.load('800 100px "Geist Mono"').then(start, start);
    else start();
    return () => { gone = true; api?.stop(); };
  }, [run, shape, tone, themeKey]);
  return label
    ? <canvas ref={ref} data-field={shape} role="img" aria-label={label} />
    : <canvas ref={ref} data-field={shape} aria-hidden="true" />;
}

/* Text that resolves out of noise. Screen readers get the plain text from `srText`. */
export function Decode({ text, run = true, className = "decode" }: { text: string; run?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!run) { el.innerHTML = text.split("|").map(l => `<span class="ln">${l}</span>`).join(" "); return; }
    return decode(el, text);
  }, [run, text]);
  return <span ref={ref} className={className} aria-hidden="true" />;
}
