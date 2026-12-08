# Design decisions: homepage (update after each session)

## Built so far
- Homepage in plain HTML, CSS and JS: `index.html`, `style.css`, `script.js`
- Menu overlay (open/close, Esc, focus kept inside)
- Work card hover (lift, shadow, filled arrow)
- Work page (`work.html`, `work.js`) with five filters: All, UX strategy, Mobile app, Web, Web & Mobile

## Decisions
- **Stack:** plain HTML/CSS/JS, no build step, hosted on GitHub Pages
- **Typeface:** Geist (Google Fonts), weights 400/500/600
- **Colours:** background #F4F2EE, text #111111, muted #56534D, accent indigo #575BC5, panel #FBFAF7, border #E3DFD6
- **Layout:** 1440 desktop, 80px side margins, offset work grid (wide + narrow cards)
- **Components:** soft rounded cards (20px), dotted section dividers, rounded dark contact card, MUI icons inlined as SVG
- **Hover:** cards lift 8px with a soft shadow, arrow button fills dark, 250ms ease-out
- **Menu:** floating rounded panel top-right, Home marked as current with an indigo tint
- **Accessibility:** skip link, visible focus rings, aria-current on the current page, reduced-motion support, indigo accent checked at about 5:1 on the page background

## Work page
- Each filter has its own layout copied from the Figma frames (card order and widths). Layouts live in `work.js`; edit them there.
- Which filters a project belongs to is set per card in `work.html` (`data-filters`).
- Filters can be linked, e.g. `work.html#mobile-app`. The project count updates with each filter.
- Counts: All 9, UX strategy 4, Mobile app 7, Web 6, Web & Mobile 4
- Intro mentions that some projects are hidden due to NDA

## Case study page (`saas-case-study.html`, `case-study.js`)
- Layout: back link, large title, tags, hero image, quote with Role / Type / Focus, My role (numbered rows), The process, Next project
- The process: the left list is sticky (CSS `position: sticky`) and stops when Final designs ends. The item for the section being read is highlighted in indigo with a left bar (`case-study.js`).
- Sections follow the Figma right column: Design process, UX Research, User journey map, Competitive analysis, How do we add AI?, Wireframes (approved), Final designs
- Images keep their own proportions, in `assets/saas/` (names listed in `saas-case-study.html`). A coloured placeholder shows if a file is missing.
- On screens under 900px the left list is hidden.

## Careem Incentives case study (`careem-incentives-case-study.html`)
- Same page template and `case-study.js` as the other case studies, with more content, so it is organised differently:
  - Results (4.7% / 4.6% / 5.3%) come right after the intro, before the process, so the outcome is seen first. They are not repeated at the end.
  - The problem statement ("How might Careem...") has its own section.
  - The left list has group headings (Understand, Explore, Deliver) and six items: User research, Insights, Gamification, Exploration, Final design, Project learnings.
  - "Goal: Educate. Inform. Motivate." sits between Insights and Gamification with no number and no entry in the left list. Insights stays highlighted while it scrolls past.
- User research: the three tenure groups sit on a dotted timeline, then a pull quote panel
- Gamification has a "What didn't work" callout with an indigo bar on the left
- Images go in `assets/careem/` as .png: `novice`, `midway`, `veterans`, `gamification`, `exploration`, `final-design`. The hero uses `assets/careem-captain.jpg`.
- Next project card (Blocking Experience) links to `#` until that page exists
- Still to confirm: role, tags and focus in the intro are my wording

## Approved
- Homepage layout and copy as in Figma (Desktop - 1)
- Intelex Technologies ULC added to "Worked with"

## Still open
- Project thumbnails: drop files into `assets/` (names are in index.html)
- Pages the menu links to: illustrations.html, resume.html
- Project pages: the SaaS card links to `saas-case-study.html`; other cards link to `#` until their pages exist
- Information architecture: removed from the right column in Figma but still in the left list there. Code follows the right column (7 sections); decide whether to restore it.
- Work thumbnails: alerti.jpg, careem-blocking.jpg, careem-scorecard.jpg, al-ghurair.jpg, venturedive.jpg (the other four are reused from the homepage)
- UI/UX filter pill appears in only one Figma frame, so it is not built
- Contact: currently a mailto link; form not chosen
- Mobile layout: basic stacking only, not designed in Figma
- Analytics: none yet
