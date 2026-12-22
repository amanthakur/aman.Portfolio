/* The two ways to read the portfolio: as a chat, or as one long page. */
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { IMG } from "../data/images";
import { smooth } from "../lib/motion";
import { useApp, type Turn } from "../state";
import {
  About, AiTools, ContactForm, Education, Hero, Hobbies, Industries, Skills, Tiles, Timeline, Workshop
} from "./blocks";
import { JourneyCard } from "./journey";
import { TOPICS } from "./topics";

function Welcome() {
  return (
    <div id="welcome">
      <Hero level={1} />
      <div className="shead"><h2>Selected work</h2><p className="slede">Four products I designed, in security, public health, transplant care and entertainment, and Neev, the design system I build them on.</p></div>
      <Tiles level={3} />
      <div className="glance"><h3>Industries I’ve designed for</h3><Industries /></div>
    </div>
  );
}

/* One question and its written answer. On arrival it scrolls into place and the
   answer's parts come in one after another. */
function TurnView({ turn, focus, last }: { turn: Turn; focus: boolean; last: boolean }) {
  const { announce } = useApp();
  const self = useRef<HTMLDivElement>(null), answer = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = answer.current, el = self.current;
    if (!box || !el || !last) return;
    [...box.children].forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(Math.min(i, 8))));
    box.classList.add("stagger");
    el.scrollIntoView({ behavior: smooth(), block: "start" });
    const h = box.querySelector("h2");
    if (h) {
      announce("Answer: " + h.textContent);
      if (focus) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }
    // Runs once, when this turn arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const topic = TOPICS[turn.id];
  return (
    <div className="turn" ref={self}>
      <div className="user enter"><p><span className="sr-only">You asked: </span><span>{turn.text}</span></p></div>
      <article className="bot">
        <div className="who"><img src={IMG.avatar} alt="" /><span className="label">Written by Aman</span></div>
        <div className="answer" ref={answer}>{topic.render({ opts: turn.opts, userText: turn.text })}</div>
      </article>
    </div>
  );
}

export function ChatView({ turns, focusKey, hidden }: { turns: Turn[]; focusKey: number; hidden: boolean }) {
  const { session } = useApp();
  return (
    <div className="col" id="chatView" hidden={hidden}>
      <p className="notice">Pre-written answers. Not live chat or AI.</p>
      <Welcome key={session} />
      <div id="log">
        {turns.map((t, i) => <TurnView key={t.key} turn={t} focus={t.key === focusKey} last={i === turns.length - 1} />)}
      </div>
    </div>
  );
}

/* Every section opens the same way: its name, and one line on why it is there. */
const Block = ({ id, title, lede, children }: { id: string; title: string; lede?: string; children: ReactNode }) => (
  <section id={`p-${id}`}><div className="shead"><h2>{title}</h2>{lede && <p className="slede">{lede}</p>}</div><div className="block">{children}</div></section>
);

export function PageView({ hidden }: { hidden: boolean }) {
  const { pageSubject } = useApp();
  return (
    <div className="col page" id="pageView" hidden={hidden}>
      <>
        <section id="p-top"><Hero level={1} /></section>
        <Block id="work" title="Selected work" lede="Four products I designed, in security, public health, transplant care and entertainment, and Neev, the design system I build them on."><Tiles level={3} /></Block>
        <Block id="about" title="About me" lede="Who I am, the rules I hold AI features to, and the process I follow from question to release."><About /></Block>
        <Block id="experience" title="Experience" lede="Nine roles, from my first internship in 2013 to leading design for AI products today.">
          <JourneyCard /><Timeline />
          <div className="facts-2"><div><h3 className="sub">Education</h3><Education /></div><div><h3 className="sub">Industries</h3><Industries /></div></div>
        </Block>
        <Block id="skills" title="Skills and tools" lede="The methods I use with teams, and the tools I open every day."><AiTools /><Skills /></Block>
        <Block id="workshop" title="Data storytelling workshop"><Workshop /></Block>
        <Block id="hobbies" title="Outside work" lede="What I do when I’m away from the screen."><Hobbies /></Block>
        <Block id="contact" title="Contact"><ContactForm key={pageSubject} subject={pageSubject} /></Block>
        <p className="page-foot">Built with the <a href="/design-system/">Neev Design System</a>: the colours, type, components and motion behind this site.</p>
      </>
    </div>
  );
}
