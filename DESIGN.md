# Design System: Discfile · Y2K Blog Kit

A Google Stitch screen brief written with the Stitch Design Taste workflow in Codex Cloud. Use the collection spec for the catalogue only. When generating another screen inside a blog, inherit that edition's own palette, type and spatial conventions through every state.

## 1. Visual Theme & Atmosphere

The catalogue feels like opening a pristine 2002 CD-ROM insert under a desk lamp. On a scale of ten, variance 8, motion 5, density 4. Pair a low, fast, forward-leaning wordmark with a highly polished silver object. Precise registration marks, hairlines and a single candy-pink ink give print structure to the luminous surface. The previews are working pages photographed at desktop scale. Keep Chinese labels direct. Let the art carry the nostalgia.

| Edition | Art direction and reading rhythm | Variance / motion / density |
| --- | --- | --- |
| Bluewave | An underwater audio portal. Hard glints on clear resin, a floating disc, elliptical controls, feature followed by a channel index. | 7 / 6 / 5 |
| Moss OS | A quiet pixel desktop at a green hillside. Shortcuts beside a bevelled file window. A task strip anchors its bottom. | 7 / 4 / 7 |
| Low Band | A field receiver in darkness. Wire survey, indexed transmissions, an actual text prompt and direct clickable routes. | 8 / 5 / 8 |
| Peach Mail | A notebook on checked cotton. Hand-drawn paper mascot, date stamps, ruled writing area and adjacent notebook tabs. | 7 / 4 / 4 |
| Offset | An independent urban print issue. Oversized condensed flag, grainy duotone architecture, narrow numbered columns, blunt rules. | 9 / 3 / 6 |

## 2. Color Palette & Roles

Each row is a complete independent system. Use its sole accent (HSL saturation below 80%) for selections, marks and emphasis. Derive material highlights, washes and shadows only by mixing that row's colors with white or its ink. Use ink on light accents, or canvas on dark accents. Metadata must retain readable contrast.

| System | Canvas | Reading surface | Ink | Secondary type | Rule | Accent |
| --- | --- | --- | --- | --- | --- | --- |
| Discfile | Disc fog #F1F3F6 | Gloss #FFFFFF | Carbon #15161C | Steel #535865 | Nickel #B9BFC9 | Candy #ED5DA4 |
| Bluewave | Ice #E9F6FB | Shell #FFFFFF | Abyss #092F49 | Sounding #385D72 | Mist #91BACD | Lagoon #197BA7 |
| Moss OS | Lichen #CFE3D5 | Porcelain #F3F5F2 | Pine #172D28 | Fern #415850 | Etch #82958A | Spruce #28604E |
| Low Band | Night #101310 | Casing #191E19 | Paper #EDF3EA | Dust #A5B0A2 | Fence #465044 | Signal #B6E565 |
| Peach Mail | Blush #FAEAF0 | Milk #FFFCFD | Cocoa #452833 | Ribbon #764959 | Thread #D8AFBE | Berry #AC385F |
| Offset | Stock #F4F3EF | Chalk #FFFFFF | Toner #181817 | Graphite #53534F | Ash #ADADA7 | Vermilion #CB3828 |

## 3. Typography Rules

Use locally stored Latin fonts and PingFang SC, Microsoft YaHei, Noto Sans CJK SC fallbacks for Chinese. Catalogue display uses heavy italic Archivo, tracking −0.06em, clamp from 2.2rem to 6rem. Set a small four-point mark inline at the optical center of the display. Move substantial hero artwork to its own row on narrow screens. Set labels and all dense numbers in monospace at 0.75–0.875rem. Body copy starts at 1rem with 1.8 leading, reading measure capped at 65ch.

Bluewave uses rounded Outfit and relaxed airy titles. Moss OS pairs pixel-cut Silkscreen labels with functional sans Chinese. Low Band uses Space Mono, tabular addresses and uppercase file codes. Peach Mail pairs handwritten Caveat with gently spaced Chinese. Offset uses tightly set Anton caps with compact bold Chinese subtitles. Scale headings fluidly. Keep full article headings quieter than the front covers.

## 4. Component Stylings

- Give the catalogue a fine grid behind the hero and cool chrome preview frames. Use large linked snapshots, intrinsic aspect ratios, a short caption and an explicit source action. The view selector switches between a two-up shelf and a compact list. Only the complete download receives primary weight.
- Use crisp outlined controls with clear pressed states. Press by 1px. Adapt edges to resin pills, 2px desktop bevels, squared terminal lines, stitched paper and solid press blocks respectively. Shadow only physical sheets and lifted windows. Give every keyboard target a contrasting 3px focus ring.
- Place a visible label above each search field. Display result counts from real entries. Give an empty search a recovery action and a missing story a direct link to the archive. No loading theatre for local content. If future asynchronous data requires a placeholder, match the final text geometry.
- Expose selected state without relying on color alone. Use native links for navigation, native buttons for actions, semantic time and article elements. Keep controls at least 44px high and wide.

## 5. Layout Principles

Use CSS Grid, a 1240px catalogue maximum and fluid side gutters. Asymmetric hero with separate typography and object zones. Let two real screens dominate the shelf. Desktop portals use a lead and compact rail, the desktop reserves space for shortcuts, the receiver uses separators, the journal reads like bound stationery, the magazine grounds its type on a baseline grid. Maintain a 4px spacing unit, 16–32px internal space and clamp(3rem,8vw,6rem) between major sections.

Below 768px collapse content grids to one column, switch wide navigation to a compact row or disclosure, reflow metadata and keep artwork legible. Do not crop text, hide overflow to mask bugs or require horizontal panning. Use min-height:100dvh for full-height compositions. All routes, including archive and standalone articles, must be readable at 320px.

## 6. Motion & Interaction

Approximate a critically damped spring (stiffness 100, damping 20) with cubic-bezier(.2,.8,.2,1). Stagger list entrances at 45ms, 320ms duration. Reserve perpetual motion for a small active detail per screen, such as a floating glint, pulsing mark or blinking prompt. Animate transform and opacity exclusively. Under prefers-reduced-motion remove loops, transitions and entrance delays. Never let animation gate access to content.

## 7. Anti-Patterns (Banned)

Never use emoji decoration, Inter, generic serif faces, pure black, neon glows, saturated purple-blue washes, gradient headline text, custom cursors, overlapping text and images, equal three-card rows, centered catalogue heroes, fabricated metrics, generic placeholder names, marketing clichés, scroll instructions or bouncing arrows. Avoid hotlinked assets, broken images, fake window controls, tracking and network-dependent reading.
