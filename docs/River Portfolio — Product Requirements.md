# River Portfolio — Product Requirements

Nov 29, 2026 · @Ani

## Overview

A personal UX/interaction design portfolio built as one continuous scroll down a Bengal river, from a still pond to the open sea. The experience carries the identity; the case studies carry the hiring decision. Every immersive element must either explain the content or get out of its way.

**Problem.** Student portfolios either look like templates or bury the work under spectacle. This site must be memorable in the first ten seconds and fully usable by a recruiter in under two minutes.

**Goals**

1. Present 3–4 case studies that a recruiter can reach in one click from any point on the page.
2. Express personality, cultural roots and design philosophy (flow, adaptability, interconnection) through the environment, not through text.
3. Demonstrate interaction design skill through the site's own motion and navigation.
4. Stay fast, accessible and maintainable by one person.

**Non-goals**

- A literal or illustrated nature site (cartoon fish, heavy greenery).
- Bengali script or numerals anywhere in the interface beyond the hero name-decode animation.
- A CMS, blog or e-commerce features in v1.

## Audiences and success criteria

Recruiters are the primary audience: they skim, decide fast and must never be blocked by the experience.

| Audience | What they need | Time on site (assumed) |
| --- | --- | --- |
| Recruiters | Name, role, projects, resume, contact | 1–2 min |
| Designers and hiring managers | Process, rationale, craft in case studies | 5–10 min |
| Non-UX visitors | A clear, plain-language sense of who you are | 1–3 min |

**Success criteria**

- Name, role and a path to the work are visible within the first screen after the loader.
- Any case study is reachable in one click from the persistent navigation.
- Resume and contact are reachable in one click from anywhere.
- Lighthouse performance ≥ 85 on mobile, accessibility ≥ 95.
- With motion reduced or WebGL unavailable, all content remains readable and navigable.

## Concept and narrative arc

The scroll is a journey downstream through a Bengal river system: still pond, flowing river, Sundarbans delta, open sea. Habitat and light change together, so every section belongs to one place and one time of day.

&#91;embedded content: narrative arc · 7 sections, 4 habitats\]

The work (D) sits in full daylight, the clearest moment of the journey; each signature colour belongs to one stage only.

**Why the river.** Water stands for movement, adaptability and flow; an ecosystem stands for interconnection. Bengali roots come through in the geography, the river's silt colours and kash grass, never through script or overt symbols.

**Core rules**

- **One camera.** The site looks straight down at the water almost throughout. Every asset must match this view.
- **One signature colour per stage.** Lotus pink, hilsa silver, tiger amber. They never compete on one screen.
- **Surface and depth.** The surface holds the scannable summary; going "below" (the ripple transition) opens the detail.
- **The tiger is symbolic, stated in one line.** Proposed: patience and precision — a designer tracking a problem before acting. To be confirmed (see Open questions).

## Site structure

One long homepage in seven sections, plus one page per case study. A persistent top navigation (Work · About · Process · Resume · Contact) appears once the loader clears and stays visible on every page.

| # | Section | Habitat · light | Content | Signature moment |
| --- | --- | --- | --- | --- |
| A | Loader | Still pond · night | None | A drop falls; the ripple expands and clears to reveal the homepage |
| B | Hero + nav | Still pond · night | Name, role, one point-of-view line, "View work" link | Cursor leaves faint ripples on the water |
| C | About | Pond · pre-dawn | Short bio, photo, interests, a light cultural note | A lotus blooms on scroll, revealing the About content |
| D | Case studies | River · daylight | 3–4 projects: title, role, one-line outcome, thumbnail | Click sends a ripple from the card into the case study page |
| E | Fish | River · midday | To be decided (see Open questions) | A silver hilsa-like school flashes as it turns |
| F | Design process | Mangrove delta · shade | 4–5 stages of your process | Pugmark trail marks each stage; the tiger is revealed at the end |
| G | Closing + contact | Delta to sea · golden evening | Closing line, email, LinkedIn, resume | Kash grass sways; a boat on the water, the first human presence |

**Section requirements**

- **A. Loader:** at most 1.5 s; shown only on first visit per session; never shown on case study pages or back-navigation.
- **B. Hero:** name and role in readable HTML text in the first screen. The "View work" link jumps straight to D.
- **C. About:** text is readable from the start of the bloom, not held until it completes. Scrolling back reverses the bloom.
- **D. Case studies:** each card works as a normal link (keyboard, middle-click, copyable URL). The ripple transition is an enhancement on top.
- **F. Process:** each stage has a title and one or two lines. The tiger shows as a trace (eyes, stripes of light through roots, a top-down swim), never as a full illustration.
- **G. Contact:** an email that can be copied, LinkedIn and resume PDF. No contact form in v1.

**Case study page template:** overview (role, team, timeline, tools) → problem → process → key decisions → outcome → reflection → next project. Minimal or no WebGL; a calm river-surface header is enough.

## Visual direction

Photographic and physical, not illustrated: water rendered as refraction, caustics and reflection; creatures and plants from licensed photography and footage. The moodboard's top-down framing is the house style.

**Palette (starting values, to be tuned on screen)**

| Role | Name | Hex | Used in |
| --- | --- | --- | --- |
| Base | Night water | #0E1412 | Loader, hero, process |
| Surface | Celadon water | #9FB0A3 | River sections |
| Earth | Silt khaki | #A89A6E | River, delta |
| Growth | Mangrove green | #4E6B3A | Process |
| Light | Kash cream | #EFE9DC | Contact, body text on dark |
| Accent 1 | Lotus pink | #E7A3B4 | About; site-wide focus and hover states |
| Accent 2 | Hilsa silver | #C9D3D6 | Fish section |
| Accent 3 | Tiger amber | #D9822B | Process only |

**Typography**

- Display: an editorial serif (candidates: PP Editorial New, Fraunces).
- Body and UI: a neutral grotesk (candidates: General Sans, Neue Montreal). Avoid Inter.
- Body text at least 16 px; contrast at least 4.5:1 against every background it sits on, including over video.

**Texture and treatment**

- Fine film grain over the whole canvas; soft caustic light in river sections.
- One colour grade across all stock so clips read as one shoot.
- Your own illustrations, when added, are limited to case study diagrams or thin line work over photography. The same creature is never shown both as photo and as illustration.

## Interaction and motion

Motion follows water physics: slow ease-outs, no bounces, nothing snaps. Scroll drives the story, but never locks or hijacks it; the visitor can always scroll at normal speed and skip anything.

| Element | Trigger | Built with | Fallback (reduced motion / no WebGL) |
| --- | --- | --- | --- |
| Loader ripple | Page load | WebGL shader | Short fade-in |
| Cursor ripples | Pointer move (desktop), tap (mobile) | Water shader | None |
| Light and time-of-day shift | Scroll position across the whole page | One shader value scrubbed by scroll | Static background colour per section |
| Lotus bloom | Scroll through About | Video or image sequence scrubbed by scroll | Single still of the open lotus |
| Project hover | Pointer over card | Refraction distortion on thumbnail | Subtle scale on the card |
| Ripple page transition | Click on a project | Shader from click point, then route change | Instant navigation |
| Fish school | Ambient in River; drifts toward an idle cursor | WebGL particles, silver-green shader | Hidden |
| Pugmark trail | Each process stage enters view | DOM/SVG reveal | All stages shown |
| Tiger reveal | End of Process | Alpha video loop or stripes-of-light shader | Still image |
| Kash grass sway | Ambient in Contact | Footage or wind shader on a still | Still image |

**Rules**

- Parallax: at most three depth layers (light, surface, shadow below).
- No animation is required to read or reach content.
- Fish and tiger are never navigation; navigation is always plain labelled links.
- Respect `prefers-reduced-motion` everywhere.

**Mobile**

- No parallax; shader rendered at half resolution; tap ripples kept.
- Lotus and tiger use lighter video encodes; fish count reduced.
- Navigation collapses to a simple menu button with the same five links.

## Assets and licensing

v1 uses licensed stock photos and footage only; your own illustrations come later. Moodboard images are reference only and never ship.

**Every asset must meet this spec**

- Overhead or near-overhead view, locked-off camera (no camera movement).
- Dark or plain background so it blends into the water.
- 4K source where available.
- Licence allows commercial web use. Anything with people needs a model release; "editorial only" is excluded.

**Shot list**

| Section | Search terms | Notes |
| --- | --- | --- |
| A, B | water drop black surface slow motion top view | Reference only; built as a shader |
| C | lotus blooming timelapse black background | Fixed camera; export as image sequence or all-intra video for smooth scrubbing |
| D | caustics light shallow water top view; clear river stones overhead | Texture under the shader |
| E | hilsa scales macro; silver fish school overhead | Texture reference for particles |
| F | mangrove river aerial drone top down; tiger swimming overhead dark water | Overhead tiger footage is rare; stripes-of-light is the fallback |
| G | kash grass wind golden hour; wooden boat river sunset | Check model release if people are visible |

**Tracking:** keep a licence log (asset, source, licence type, date, file name) in the repo.

## Technical architecture

Next.js renders all content as static HTML; one fixed full-screen WebGL canvas sits behind it and is added after first paint. The site must work completely before the canvas exists.

| Layer | Choice | Responsibility |
| --- | --- | --- |
| Framework | Next.js (App Router), static export | Routing, pages, image optimisation |
| Content | MDX files per case study | Case studies written as text, no CMS |
| 3D / WebGL | Three.js via React Three Fiber + drei | Water shader, ripples, caustics, fish particles |
| Scroll | Lenis + GSAP ScrollTrigger | Smooth scroll, scroll-driven values, lotus scrubbing |
| Video | WebM/MP4, all-intra encodes for scrubbed clips | Lotus, tiger, kash grass |
| Styling | CSS variables for the palette; CSS Modules or Tailwind | Design tokens, layout |
| Hosting | Vercel or Netlify | Builds, previews, CDN |

**Rules**

- One canvas for the whole site; sections change its uniforms, not its scene.
- Load the canvas lazily, after the hero text has rendered.
- Case study pages load little or no WebGL.
- Shader quality steps down on low-power devices (detect GPU tier, frame rate).
- Text is never rendered inside WebGL.

## Performance, accessibility and mobile

Targets are budgets: a feature that breaks one is cut or simplified, not shipped.

| Metric | Target |
| --- | --- |
| Largest Contentful Paint (mobile, 4G) | ≤ 2.5 s |
| Cumulative Layout Shift | ≤ 0.1 |
| Initial JS before canvas | ≤ 150 KB gzipped |
| Total homepage media, first load | ≤ 8 MB (videos lazy-loaded per section) |
| Frame rate during scroll | 60 fps desktop, ≥ 30 fps mid-range phone |
| Lighthouse | Performance ≥ 85 mobile, Accessibility ≥ 95 |

**Accessibility (WCAG 2.2 AA)**

- All content in semantic HTML with correct heading order; the canvas is `aria-hidden`.
- Full keyboard navigation with visible lotus-pink focus states; a "Skip to work" link first in tab order.
- Text contrast ≥ 4.5:1 over every background, including moving video (add a scrim where needed).
- `prefers-reduced-motion`: no loader animation, no scroll-scrubbed motion, stills replace video.
- Videos are decorative and muted; nothing important is conveyed only through motion or colour.

**Mobile**

- Designed mobile-first for content; the experience is layered on for larger screens.
- Touch targets ≥ 44 px; no hover-only information.
- Test on one mid-range Android phone and one iPhone before launch.

## Scope, milestones, risks

Case studies are written first; the experience is built on a site that already works without it.

**Milestones (in order; dates to be set)**

1. **Content:** write 3–4 case studies, About text, process stages, hero line. Gate: a recruiter could hire from plain text.
2. **Static site:** Next.js, MDX case studies, navigation, layout, typography, palette. No WebGL. Gate: deployable and fully usable.
3. **Prototype the two risky moments:** water shader with loader ripple, and the ripple page transition. Gate: both feel right within one week, or the direction is revisited.
4. **Assets:** license stock against the shot list; grade and encode.
5. **Scroll story:** time-of-day shift, lotus bloom, fish, pugmark trail and tiger, kash grass.
6. **Mobile, accessibility and performance pass** against the budgets above.
7. **Usability test** with 3–5 people (include at least one recruiter or non-designer), fix, launch.

**v1 scope:** everything above. **Later:** your own illustrations, sound, more case studies.

**Risks**

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Build time crowds out case studies | Weak portfolio content | Milestone 1 before any WebGL |
| About before Work delays recruiters | Work seen later or not at all | "View work" link in hero; Work first in nav |
| Overhead tiger footage unavailable | Process moment weakens | Stripes-of-light shader fallback |
| Stock clips look mismatched | Site feels assembled | Strict asset spec; one colour grade |
| Video and WebGL weight | Slow mobile load | Budgets above; lazy load per section |

**Open questions**

- [ ] What does the Fish section (E) contain, or is it ambient motion between D and F?\
I'm not sure yet but we can integrate something there but i was thinking of it as an ambient motion between D and F
- [ ] Tiger symbolism in one line: confirm patience and precision, or name your own.\
The one you mentioned.
- [ ] Hero point-of-view line: draft 3 options.\
yet to do
- [ ] Which 3–4 projects make the cut\
 i have 5 for the time being, will be adding 2 or 3 more
- [ ] Final typefaces and licences.\
yet to decide but mostly serif
