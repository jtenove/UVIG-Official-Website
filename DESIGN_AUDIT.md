# UVIG website: design audit and polish plan

Scope: index, events, research, team, join, crossword (puzzles). Checked at 1440, 820 and 390 px wide.
Method: measured computed styles and CSS in all six pages, plus screenshots at three sizes. No code was changed.

## 1. Overall impression

The foundation is good. Navy, warm paper and a brass accent, with serif headings over a clean sans, read as credible and student-run-finance. The problem is drift: each feature was added with its own sizes, radii, colours and section treatments, so pages feel like cousins rather than one site. The fix is mostly *removing variation*, not redesigning.

## 2. Token coverage (design-system audit)

| Category | Defined | What the code actually does |
|---|---|---|
| Colour | 11 tokens | ~60 distinct hex values in CSS/HTML. About 25 are near-duplicate greys, creams and blues (#EEF0F3, #ECEEF2, #E9EBEF, #EEF1F5, #EEF1F6, #EEF2F7...). Text blues #B7C2D6, #C9D2E0, #9AA3B0, #8EA0B8 are hard-coded. |
| Font sizes | none | ~38 distinct sizes, including 10, 10.5, 11, 11.5, 12.5, 13.5, 14.5, 15.5. Most-used: 14, 12, 13, 15, 13.5. |
| Heading sizes | none | Section h2 is 24, 26, 28, 32, 34 and 36 px depending on the page. Hero h1 is 58 (home), 52 (inner), 44 (puzzles), 36 (join) px. |
| Radius | 6 tokens (`--r-*`) | 14+ values in use: 2, 3, 4, 6, 8, 10, 12, 14, 22, 28, 32 px, pills and circles. Only ~40 declarations use the tokens. |
| Shadow | 2 tokens | 12+ hand-written shadows beside them. |
| Spacing | none | Section padding is 72, 96 or 0 depending on the page. Gaps use 4 to 40 px in no fixed scale. |
| Breakpoints | none | 860, 1000, 700, 640, 620, 520, 480 and 400 px are all used. |

## 3. Findings by page

### Cross-site
| Finding | Severity | Fix |
|---|---|---|
| Type scale is not a scale (38 sizes, 6 h2 sizes). | 🔴 | Define 8 steps and map everything to them. |
| Brass `#B99A5B` is used for small 12 px eyebrows and tags on light backgrounds. Contrast is 2.6:1 (needs 4.5:1). | 🔴 | Add a darker brass `#8A6D2F` (4.7:1) for text on light. Keep the bright brass for lines and on navy (6.1:1). |
| Light-grey text `#9AA3B0` (2.6:1) used for crossword completed clues. | 🟡 | Use graphite. |
| Dark-section styles differ: home has a full-width navy newsletter band (16 px inset, 28 px radius), an *inset* banner (107 px each side) and a rounded-top footer. | 🟡 | One "dark band" component: same inset, radius and padding. |
| Mixed button sizes: nav 42 px, hero 49 px, card CTAs 40 px, calendar 40 px, small text buttons. | 🟡 | Three sizes (sm 36, md 44, lg 52) with one radius (pill). |
| Radii: cards use 14, 16, 22 or 28 depending on the page. | 🟡 | Two radii: 12 (inputs, small) and 20 (cards, bands). Pills stay pills. |
| Some pages have a sticky header over a hero (home), others a boxed hero (inner pages), others none (join, puzzles). | 🟡 | One header, one inner-page hero pattern. Puzzles and join get the same header and nav. |
| Footer text differs between pages (team omits "Built by students..."). | 🟢 | Single footer component. |
| `.reveal` fade-ins leave large blank areas until scrolled into view (the home "Featured Research" gap shown in screenshots). | 🟡 | Shorter distance, reveal as soon as 5% is visible, and no reveal for above-the-fold or first-after-hero blocks. |

### Home
- Section heading sizes: Upcoming 28, Featured 28, What is UVIG 32, Bridging 36, Investors Club 34, Three Ways 28, Puzzles 24. Make them all one size.
- Order and spacing between sections is uneven (the navy band sits directly on "Three Ways" with almost no gap).
- Hero is the only page with a centred title. Fine for a landing page, but its nav links disappear on mobile until the menu opens, and it uses 58 px where the other heroes use 52.
- Stats show "0" in the static screenshot until they scroll in. Make sure the final value is the no-JS fallback.

### Events
- Past events grid mixes three media treatments: flyer on grey tint, real photo, and navy date tile. It reads as inconsistent. Choose one rule: photo if there is one, flyer if there is one, else the navy tile with the same height for all.
- Flyer cards leave wide empty grey margins (the poster is portrait inside a landscape frame).
- Metadata uses mono text at 11 to 12 px in grey. Tight and low-contrast.
- The "Asset Management Panel" card is in Past with a flyer. You asked earlier for photos on it. Waiting on photos.

### Research
- Card row ends with a lone fourth card. Use a 2-column layout when there are 4, or a 3-column with a featured first card.
- Tag pill, date and sector label are three different small styles on one card.

### Team
- Fine structurally. Cards, tabs and co-president banner use three different radii (12, 16, 28).
- Avatars are initials only; consistent, but looks empty next to photo-heavy pages. Optional.

### Join
- No site navigation, and the card floats in the top-left of a mostly blank page at desktop size (it is not vertically or horizontally balanced against the viewport).
- Progress bar, eyebrow, heading (26 px), body and benefits box each use their own padding and radius.

### Puzzles (crossword)
- Centred hero at 44 px, different from every other page. Sits on a pale background with no header navigation.
- Crossword grid uses its own greys and beige. The beige tint (`#F5EEDF`/`#F2EEE4`) appears nowhere else.
- Cell numbers are 8 px at default grid size.

### Mobile
- Page margins are 16 px on the hero and cards but 24 px (`.wrap`) on text. Edges don't line up.
- Calendar menu, pills and tabs are all at least 40 px tall (good). Several footer and inline links are under 32 px.
- Inner hero cards leave very little breathing room around the title.

## 4. What works well
- Palette and font pairing are right for the audience.
- Cards, shadows and whitespace on Events/Research are clean.
- Mobile layouts hold together, with no horizontal scroll.
- Navigation is simple (3 links and one CTA).
- Focus rings, reduced-motion handling and button hit areas are mostly in place.

## 5. Proposed system (what everything will be mapped to)

**Colour (all as CSS variables)**
- Navy 900/700/600, ink, graphite, paper, white (unchanged).
- Brass `#B99A5B` for lines, dots, on navy. Brass-text `#8A6D2F` for text on light.
- Surfaces: `--surface` (white), `--surface-alt` (one cool grey-blue `#EEF1F6`), `--hairline`.
- On-navy text: `--on-navy` (#fff), `--on-navy-muted` (#C9D2E0). Retire #B7C2D6, #9AA3B0, #8EA0B8.
- Status: green, red (unchanged).

**Type scale** (serif for headings, sans for UI, mono only for dates and numbers)
| Token | Size | Use |
|---|---|---|
| display | 52 (desktop) / 36 (mobile) | hero h1 |
| h2 | 32 / 26 | every section heading |
| h3 | 22 / 20 | card and sub-section titles |
| h4 | 18 | small card titles |
| body-lg | 17 | lede |
| body | 15 | paragraphs |
| small | 13 | meta, captions, buttons |
| micro | 12 | eyebrows and tags (uppercase, tracked), nothing below 12 |

**Spacing**: 4, 8, 12, 16, 24, 32, 48, 72, 96. Section padding 72 (56 mobile). Page gutter 24 (16 mobile) everywhere.
**Radius**: 12 and 20, plus pill. **Shadow**: soft, lift (existing two). **Breakpoints**: 1000, 860, 560.
**Buttons**: primary, secondary (outline), on-dark variants; sm 36, md 44, lg 52.
**One of each component**: header, page hero, section heading, card, dark band, tag/pill, form field, footer.

## 6. Plan (in order, each step shipped and tested separately)

1. **Foundations**: add tokens (colours, type scale, spacing, radii) to `:root`, add `--brass-text`, fix contrast. No visible change except contrast fixes. *Low risk.*
2. **Typography pass**: collapse font sizes and heading sizes to the scale across all pages.
3. **Sections and layout**: same gutters, section padding, section heading, and dark-band component. Fix home section order spacing and the inset mismatch.
4. **Components**: buttons (3 sizes), cards (one radius, one shadow), tags/pills, tabs, form fields, calendar menu.
5. **Page fixes**: Events past-card media rule, Research 4th-card layout, Join page frame and header, Puzzles hero, Team radii, footer unified.
6. **Mobile and tablet pass**: gutters, tap targets (44 px), hero spacing, reveal behaviour.
7. **QA**: screenshots at 1440/1024/820/390 of every page before and after, contrast re-check, no horizontal scroll, Join form and calendar still working.

Risks: `style.css` is 1,500 lines with several override blocks appended over time; step 1 and 2 will merge those blocks rather than add another layer. Join form and puzzles scripts are untouched.

## 7. Decisions needed
1. Home hero: keep the centred full-bleed landing hero (recommended), or match the inner-page boxed hero?
2. Brass text: darken it for readability (recommended), or keep the lighter brass and accept the contrast failure?
3. Puzzles and Join: add the full site header and footer (recommended), or keep them as focused, distraction-free pages?
4. Events past cards: equal-size tiles with photo or flyer cropped to fit (recommended), or keep flyers uncropped?
