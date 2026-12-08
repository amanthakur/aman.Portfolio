# Ask Aman

The portfolio of Aman, AI-native product designer and principal UX engineer. It reads as a chat:
visitors pick or type a question and get a written answer, or switch to a full page. Three case
studies (Watch Out, Q-Clear, TM-Lite) open over the app.

The answers are written in advance and matched to the words people type. Nothing typed leaves the
page, and there is no AI or server behind it.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/ locally
npm run lint
```

Built with React 19, TypeScript and Vite. No UI library, no router: links such as `/#work` or
`/#case-tmlite` work on any static host without rewrite rules.

## Where things live

| To change | Edit |
| --- | --- |
| Words, projects, roles, skills, case study data | `src/data/content.ts` |
| Chat answers and how typed questions are matched | `src/components/topics.tsx` |
| Hero, About, experience, skills, workshop, contact | `src/components/blocks.tsx` |
| Case study layouts | `src/components/case/cases.tsx` |
| Pictures | `src/assets/img/` (each file is available as `IMG.<file name>`) |
| Resume | `public/resume.pdf` |
| Colours, type, spacing | `src/styles/base.css` (tokens at the top) |

```
src/
  App.tsx                 state and actions: chat log, views, menu, case studies
  state.tsx               the context components use (useApp)
  data/                   content and images
  components/
    shell.tsx             splash, side menu, top bar, question composer
    views.tsx             chat view and full page view
    blocks.tsx            sections shared by both views
    topics.tsx            written answers, suggestion chips, question matching
    ui.tsx                buttons, pictures, dot field, decoding headline
    case/                 case study overlay, shared parts, the three cases
  lib/
    field.ts              the dot field that settles into a shape
    motion.ts             ripples, view transitions, headline decode
    icons.tsx             the icon set and profile brand marks
  styles/                 base, blocks and case study CSS
```

## Accessibility and motion

Keyboard and screen reader friendly: a skip link, focus moved to each new answer, tabs with arrow
keys, and a status region that announces answers. Every animation rests when the visitor asks for
reduced motion, and the layout holds from 320px wide and at 200% text size, in light and dark mode.

The previous version of the site is kept on the `backup/old-portfolio` branch.
