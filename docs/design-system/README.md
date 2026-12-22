# Tenzor design system — Atlas-V app and website

One visual language for the Atlas-V application and its public website, so a visitor moving from the site into the app sees the same product.

**What is in this folder**

| File | What it is |
|---|---|
| `README.md` | This guide: brand, logos, colours, type, spacing, components, rules |
| `tokens.css` | Drop-in CSS tokens for Tailwind CSS v4. The colour, radius, shadow and font tokens are copied verbatim from the app (`src/app/globals.css`), plus a website-only type scale |
| `assets/atlas_mark.png` | Atlas mark, full colour, for light backgrounds |
| `assets/atlas_mark_white.png` | Atlas mark, white, for Night (dark) backgrounds |
| `assets/atlas_mark_black.png` | Atlas mark, one-colour Night, for print or single-colour use |
| `assets/tenzor-icon-light.svg` / `-dark.svg` | Tenzor Edge "T-E" icon, for light / dark backgrounds |

**Source of truth.** The app's `src/app/globals.css` and `src/components/brand/` are the source of truth. If they change, update `tokens.css` by copying them again. Do not change colour values only in the website.

---

## 1. Brand personality

Atlas-V should feel like **dependable infrastructure**: calm, clear, and built for work in the field. It wears the Tenzor Edge brand: **dark, sharp, with a red edge**.

- **Colour split:** 60% Night and white, 25% neutrals, 15% reds.
- **Friendly, not flashy:** rounded cards, soft icon badges and generous space.
- **Plain and useful beats decorative:** no stock photos and no ornamental gradients. The signature gradient belongs to the Tenzor logo only.
- **Product name:** "Atlas-V" in copy. The V stands for Visibility.

---

## 2. Logos

### Atlas lockup (product logo)

The lockup is the Atlas mark beside the word **ATLAS**, set in Sora Bold capitals with tracking 0.01em.

| Background | Mark | Wordmark colour |
|---|---|---|
| Light (white, `#F7F8FA`) | `atlas_mark.png` | Night `#0B0D12` |
| Night / dark | `atlas_mark_white.png` | White `#FFFFFF` |

Proportions, taken from the app's `AtlasLockup` component, for a mark of size `S` px:

- Wordmark font size: `0.46 × S`.
- Gap between mark and word: `0.22 × S`.

Variants:

- **With tagline:** a second line, "Integrated infrastructure & service desk", in Sora Medium, uppercase, tracking 0.12em.
  - Size: `0.26 ×` the wordmark size, never below 9px.
  - Colour: Slate `#5B6070` on light backgrounds, Silver `#A3A9B8` on dark.
  - Use it in hero areas and on login panels.
- **Endorsed:** the same second line, but reading "A Tenzor Edge product". Use it in the website header on wide screens and in the footer.
- **Mark only:** for the favicon, small footers and tight mobile headers.

Website header size: a 32–36px mark.

### Tenzor Edge logo (maker's mark)

The Tenzor Edge logo is the T-E icon (`tenzor-icon-*.svg`, gradient Crimson `#C40F2E` → Neon Red `#FF1F3D` → Ember `#FF7A2F`) beside **"Tenzor Edge"** in Sora Bold, tracking −0.03em.

- "Tenzor" is Night on light backgrounds and white on dark. "Edge" is always Edge Red `#FF2D3D`.
- For an icon of size `S`, the wordmark is `0.62 × S` and the gap is `0.3 × S`.
- It appears only as the maker's mark: in the footer, on the About page, and in "A Tenzor Edge product".
- It never replaces the Atlas logo.

### Logo don'ts

- Don't recolour, stretch, rotate, outline or add shadows to either logo.
- Don't re-letter the wordmark, for example to "Atlas-V" in a different font.
- Don't use the retired navy/teal logos.
- Leave clear space around a logo of at least half the mark's height.

---

## 3. Colour

All values are in `tokens.css` as HSL variables, with Tailwind utilities such as `bg-primary`, `text-muted-foreground` and `border-border`.

### Core palette (light mode, the default)

| Token | Hex | Name | Use |
|---|---|---|---|
| `primary` / `foreground` | `#0B0D12` | Night | Main buttons, links, headings, dark sections, the app sidebar |
| `primary-pressed` | `#1E222C` | Night pressed | Hover/pressed Night; dark-section cards |
| `background` | `#F7F8FA` | Canvas | Page background |
| `card` | `#FFFFFF` | White | Cards, header, form fields |
| `muted` / `secondary` | `#F2F3F5` | Mist | Wells, alternate sections, secondary buttons |
| `muted-foreground` | `#5B6070` | Slate | Secondary text |
| `subtle-foreground` | `#6B7080` | — | Captions, meta text |
| `border` | `#E4E6EB` | — | Card and divider lines |
| `input` | `#D5D8DE` | — | Form field borders |
| `accent` | `#FF1F3D` | Neon Red | Brand touches: icons, small bars, focus rings, the active menu item, highlighted words in headlines |
| `accent-strong` | `#C40F2E` | Crimson | A red button with white text (the one key action) |
| `accent-subtle` | `#FFF0F2` | Red tint | Soft background behind a red icon |
| `chart-3` | `#FF7A2F` | Ember | Charts and the logo gradient only |
| `chart-5` | `#A3A9B8` | Silver | Charts; secondary text on Night |

### Status colours

Always show a status colour with an icon **and** a text label, never colour alone.

| Status | Text | Surface | Icon |
|---|---|---|---|
| Done / success / covered | `#166534` | `#DCFCE7` | check-circle |
| Waiting / warning / chargeable | `#92400E` | `#FEF3C7` | clock |
| Urgent / danger / destructive | `#991B1B` | `#FEE2E2` | alert-triangle |
| Scheduled / info | `#1E40AF` | `#DBEAFE` | calendar |

### Colour rules

- **Night is the main action colour.** Primary buttons and links are Night, not red.
- **Use Neon Red sparingly:** at most **one** red action per screen or section.
  - Never use it for small text.
  - Never put white text on `#FF1F3D` (contrast is only about 3.9:1). A red button with text uses Crimson `#C40F2E` (about 6:1).
- **Red still means danger.** Delete actions and Urgent keep their own deeper red (`#991B1B`), never the brand red.
- Colour icons and tiles in brand neutrals (Mist background with a Night or Slate icon), not a different colour per category. Keep colour for status.
- **Dark mode** exists in the app: Night canvas, `#15181F` cards, Mist buttons, Edge Red `#FF2D3D` accents. The website is **light mode**, and uses **Night sections** (dark bands) for contrast.

### Contrast (WCAG AA)

| Pair | Ratio |
|---|---|
| White on Night | ≈ 19:1 |
| White on Crimson | ≈ 6:1 |
| Night on White | ≈ 19:1 |
| Slate on Mist | ≈ 5.7:1 |
| Neon Red on White (icons and rings only; non-text needs 3:1) | ≈ 3.9:1 |
| Status text on its status surface | ≈ 7:1 |
| Silver `#A3A9B8` on Night (secondary text in dark sections) | ≈ 8:1 |

---

## 4. Typography

| Role | Font | Weights |
|---|---|---|
| Headlines (h1–h3), logo wordmarks | **Sora** | 500, 600, 700 |
| Body and interface | **Inter** | 400, 500, 600, 700 |
| Asset IDs, serials, references (`T-1043`, `AST-00012`) | **JetBrains Mono** | 500 |

- Never use a weight below 400.
- Body text is at least **16px** on phones, and inputs are 16px so iPhones don't zoom.
- Inter uses `font-feature-settings: "cv11", "ss01"` (already set in `tokens.css`).

### App scale (dense working screens)

| Token | Size / line height | Weight |
|---|---|---|
| heading-1 | 20 / 1.3 (Sora) | 700 |
| heading-2 | 18 / 1.4 (Sora) | 600 |
| body | 16 / 1.5 | 400 |
| body-strong | 16 / 1.5 | 600 |
| meta | 14 / 1.4 | 500 |
| badge | 12 / 1.2, tracking 0.04em | 600 |
| code | 14 (JetBrains Mono) | 500 |

### Website scale (marketing pages; in `tokens.css`)

| Tailwind class | Size (mobile → desktop) | Font / weight | Use |
|---|---|---|---|
| `text-display` | 36 → 56px, line height 1.1 | Sora 700, tracking −0.02em | Hero headline only |
| `text-h1` | 30 → 44px, line height 1.15 | Sora 700 | Page titles |
| `text-h2` | 24 → 32px, line height 1.25 | Sora 600 | Section titles |
| `text-h3` | 20px, line height 1.35 | Sora 600 | Card titles |
| `text-lead` | 17 → 20px, line height 1.6 | Inter 400, Slate | Intro paragraph under a title |
| `text-base` | 16px, line height 1.6 | Inter 400 | Body |
| `text-eyebrow` | 13px, uppercase, tracking 0.12em | Sora 600, Neon Red or Slate | Label above a section title |

To highlight one or two words in a headline, colour them Neon Red, for example "See every asset. **Fix every problem.**". Do this once per page at most.

---

## 5. Spacing, layout and shape

**Spacing**
- Base unit: 4px (Tailwind's default scale).

**Gutters (side padding)**
- Phone: 16px.
- Tablet: 24px.
- Desktop: 32px.

**Website layout**
- Content width: `max-w-site` (1152px), centred.
- Section padding: 64px top and bottom on phones, 96–112px on desktop.
- Grids: 1 column on phones, 2 on tablet, 3 on desktop for feature tiles.

**App touch targets**
- At least 48px.
- 8px between stacked tappable rows.
- 56px sticky action bar on phones.

**Radius**

| Token | Size | Use |
|---|---|---|
| `rounded-sm` | 6px | Small chips inside inputs |
| `rounded-md` | 10px | Buttons, inputs, quick-select chips |
| `rounded-lg` | 12px | Cards, banners, dialogs, screenshot frames |
| `rounded-xl` | 16px | Large feature panels; bottom sheets (top corners) |
| `rounded-full` | — | Status badges, pills, avatars |

**Elevation.** Elevation is crisp rather than blurry, so screens stay readable in sunlight.
- Cards: a 1px `border` plus `--shadow-materio`.
- Floating elements, such as the screenshot frame in the hero: `--shadow-lg` or `--shadow-xl`.
- Dark mode: border only.
- Overlays: a 40% black scrim, with blur of no more than 4px.

---

## 6. Components

These match the app's `src/components/ui/` (shadcn/ui on Radix). The website can use the same shadcn components with `tokens.css`, and they will look identical.

### Buttons

Buttons use Inter 600. Every variant has a focus ring: 3px, in Neon Red at 40% opacity.

| Variant | Look | Use |
|---|---|---|
| **Primary** (`default`) | Night fill, white text, soft Night shadow `0 4px 12px` at 35% opacity; hover at 90% opacity; press scales to 0.98 | The main action: "Try the live demo", "Log in", "Save" |
| **Accent** (website only) | Crimson `#C40F2E` fill, white text | At most one per page, for the single most important call to action; otherwise use Primary |
| **Outline** | 2px Night border at 25% opacity, Night at 5% fill, Night text | Secondary actions: "Book a demo" next to the primary button |
| **Secondary** | Mist fill, Night text | Low-emphasis actions |
| **Ghost** | No fill; Mist on hover | Navigation and toolbar actions |
| **Link** | Night text; underlined on hover | Inline links |
| **On Night** (website dark sections) | White fill with Night text (primary), or a white 25% border with white text (outline) | Calls to action inside Night bands |
| **Destructive** | `#991B1B` fill, white text | Delete (app only) |

Sizes:

| Size | Height | Radius | Padding / text |
|---|---|---|---|
| `sm` | 36px | 10px | — |
| `default` | 40px | 10px | 20px horizontal padding |
| `lg` | 44px | 12px | 16px text |
| `xl` | 48px | 12px | Bold |

- Website hero buttons use `lg` or `xl`.
- App phone action-bar buttons are 52px tall and full width.

### Inputs

- 40px tall (48px on the website contact form), 10px radius.
- Border in the `input` colour; background Mist at 40% opacity; 16px text.
- Focus: Neon Red ring.
- Labels: Inter 500, 14px, above the field.
- Errors: `#991B1B` text with an icon, below the field.

### Cards

- White, 1px `border`, 12px radius, `--shadow-materio`, 16–24px padding.
- Feature card: a 40px icon tile (Mist or `accent-subtle` background, Night or Neon Red lucide icon, 10px radius), then an `h3` title and Slate body text.

### Badges and status pills

- Fully rounded, 12px text, Inter 600, tracking 0.04em, with an icon and a label.
- Styled as the status text colour on its status surface, with a border in the status colour at 20% opacity.
- Badges never look tappable: no hover or pressed state.

### Navigation

- **Website header:** white or translucent white (`bg-white/80` with `backdrop-blur-sm`), 1px bottom border, sticky, 64px tall. Nav links are Inter 500, Slate, turning Night on hover. The active link has a 2px Neon Red bar underneath.
- **App sidebar:** Night background, white text. The active item has a Neon Red bar and icon chip on `#1E222C`.
- **Footer:** a Night band with Silver text and white headings. It shows the Atlas lockup (endorsed variant) and the Tenzor Edge maker's mark.

### Screenshot frame (website)

- A product screenshot inside a "browser" frame: 12px radius, 1px border and `--shadow-xl`.
- A thin top bar shows three 8px Mist dots.
- On phones, show phone screenshots in a rounded 24px frame.
- Use real screenshots from the demo tenants only.

### Icons

- Use **lucide-react** (the app uses it), with a 1.75–2px stroke.
- Sizes: 16px inline, 20px in buttons and nav, 24px in feature tiles.
- Colour: Night or Slate. Neon Red only for the brand touch.

---

## 7. Website page patterns

- **Light sections** alternate White and Canvas `#F7F8FA` or Mist backgrounds, separated by space rather than lines.
- **Night band:** use one or two per page, such as the demo strip or the final call to action.
  - Background Night `#0B0D12`, headings white, body Silver `#A3A9B8`.
  - Accents in Edge Red `#FF2D3D`. Cards on it use `#15181F` with a `#262A35` border.
- **Section header:** eyebrow (13px uppercase), then an `h2`, then a `text-lead` paragraph, all centred or left-aligned consistently on a page.
- **Motion:** 150–200ms ease-out for hover and focus. Use only a subtle fade or 8px rise when sections enter the screen, and turn it off when `prefers-reduced-motion` is set. No parallax or autoplay carousels.

---

## 8. Voice in the interface

- Use plain, direct English and short sentences. Name things the way the app does: Ticket, Visit, Asset, AMC, Contract, Technician, Customer, Location, Department.
- Don't use other names for these: no "Work Order", "Field Desk" or "Incident Gateway".
- Don't claim features the product doesn't have: no "AI-powered", "ERP sync" or "cryptographically signed".

---

## 9. Do and don't

| Do | Don't |
|---|---|
| Use Night for main buttons and links | Make every button red |
| Use Neon Red for focus, icons, the active item and one key action | Put white small text on `#FF1F3D` |
| Show status with icon + text + colour | Use colour alone |
| Use a deeper red (`#991B1B`) for Delete and Urgent | Use the brand red for danger |
| Use the logos exactly as supplied | Recolour, stretch or re-letter them |
| Use real product screenshots | Use stock photos, fake UI or ornamental gradients |
| Use Sora for headings, Inter for text, JetBrains Mono for codes | Use other fonts, or weights below 400 |
| Use 16px+ body text on phones | Use tiny grey text on light backgrounds |
