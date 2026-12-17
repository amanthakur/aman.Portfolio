/* The component library pages of the Neev docs: base components, AI blocks, charts and the AI chat
   template. Each entry is the live component with one line on what it is for. */
import type { ReactNode } from "react";
import { Table } from "../parts";
import { BASE_A } from "./base1";
import { BASE_B } from "./base2";
import { BLOCKS } from "./blocks";
import { CHARTS } from "./charts";
import { AiChat } from "./chat";
import type { Item } from "./k";
import "./kit.css";

export const BASE = [...BASE_A, ...BASE_B];
export const KIT_INDEX: [string, [string, string][]][] = [
  ["Base components", BASE.map(i => [`k-${i.id}`, i.name])],
  ["AI blocks", BLOCKS.map(i => [`k-${i.id}`, i.name])],
  ["Charts and answers", CHARTS.map(i => [`k-${i.id}`, i.name])],
  ["Templates", [["k-ai-chat", "AI chat"]]]
];

function Group({ id, title, note, lede, children }: { id: string; title: string; note: string; lede: string; children: ReactNode }) {
  return (
    <section className="ds-sec" id={id} aria-labelledby={`${id}-t`}>
      <header className="ds-head">
        <h2 id={`${id}-t`}>{title}</h2>
        <p className="note ds-margin" aria-hidden="true">{note}</p>
        <p className="ds-lede">{lede}</p>
      </header>
      {children}
    </section>
  );
}

function Grid({ items }: { items: Item[] }) {
  return (
    <div className="nv-kit">
      {items.map(i => (
        <article key={i.id} className="nv-kit-item" id={`k-${i.id}`} data-wide={i.wide} aria-labelledby={`k-${i.id}-h`}>
          <div className="nv-kit-stage">{i.demo()}</div>
          <div className="nv-kit-txt"><h3 id={`k-${i.id}-h`}>{i.name}</h3><p>{i.desc}</p></div>
        </article>
      ))}
    </div>
  );
}

export function Kit() {
  return (
    <>
      <Group id="kit-base" title="Base components" note="small parts, same rules" lede={`${BASE.length} everyday parts, each built on the same tokens as the rest of the site: the 8 px rhythm, the four elevation steps, one purple for what you can act on. All of them work with a keyboard, announce changes to screen readers and follow light and dark.`}>
        <Table head={["Rule", "How the base components follow it"]} rows={[
          ["Popups close the same way", "Menus, popovers, pickers and selects close on Escape and on a click outside, and give focus back to the button that opened them"],
          ["Keys before the mouse", "Arrow keys move through every list, menu, grid and tree; Home and End jump to the ends"],
          ["Press feels physical", "Buttons scale to 97% while pressed. Popups grow from their button in 160 ms, ease-out; nothing bounces"],
          ["Numbers don’t jump", "Every changing number uses even-width digits"],
          ["Touch gets more room", "Controls are 40 px with a mouse and grow to 44 px on touch screens"]
        ]} />
        <Grid items={BASE} />
      </Group>
      <Group id="kit-blocks" title="AI blocks" note="show the work" lede="Larger pieces for products with an assistant in them. They share one idea with the portfolio: people should always see what the AI is doing, what it used, and how to stop it. Names and numbers in them are samples.">
        <Grid items={BLOCKS} />
      </Group>
      <Group id="kit-charts" title="Charts and answers" note="sample data, labelled" lede="Charts drawn in plain SVG from their data, in the three chart colours: purple, pink and aqua. Each has a text version for screen readers. Answer cards are what the assistant draws when a picture says it faster than a paragraph.">
        <Grid items={CHARTS} />
      </Group>
      <Group id="kit-templates" title="AI chat template" note="every part, working together" lede="A whole AI chat screen made only from Neev parts. Send a message, or pick a starter on a new chat, to see each state: the orb thinking, the plan, the sources, the answer writing itself, and Stop.">
        <div className="nv-kit-full" id="k-ai-chat"><AiChat /></div>
        <h3 className="ds-h3">What it is made of</h3>
        <Table head={["Part", "Built from"]} rows={[
          ["Sidebar", "New chat button, search input, recent chats grouped by day, account row. Folds into a drawer below 760 px"],
          ["Empty state", "The orb at 120 px, one question, and four starter cards"],
          ["Assistant turn", "Orb at 28 px, agent thinking, agent progress while it works, web search sources, the streamed answer, and an action row with tooltips"],
          ["Composer", "Attachments, web search toggle, model menu, dictation, and Send that turns into Stop"],
          ["Details panel", "The orb at 96 px mirroring the assistant’s state, the steps, the model and the sources. Hidden on narrow screens"]
        ]} />
      </Group>
    </>
  );
}
