# DESIGN_AGENT — Ferro Web v1.1.0

Lock SHA-256: `4657eabde46f22ec949809cdc58176658213e0f91445f8a5ba14ad6f2a54b125`
Primary token spec: `tokens.dtcg-2025.json`

## Guardrails
- Max badges per row: **2**
- Single primary CTA per surface: **Required**
- Minimum hit target: **24px** desktop / **44px** touch
- Forbid double-arrow macOS popup pickers: **Yes**
- Preserve technical casing on identifiers/paths: **Yes**
- Contrast floor: **WCAG >= 4.5:1** and **APCA >= Lc 60**

## Microcopy & Voice
- Forbid exclamation marks: **Yes**
- Forbidden vague CTAs: `Click here`, `Submit`, `OK`, `Done`
- Error formula: State what failed clearly in plain language. Explain the cause without raw stack traces or machine IDs. Provide one concrete recovery action.

## Iconography & Motion
- Stroke width: **1.5px**, lineCap: `round`, grids: 12px, 16px, 20px, 24px
- Reduced motion: `opacity-fade` (max 120ms)

## Principles
- At most 1 status badge and 1 category tag per row.
- Reserve solid primary accent fill for one CTA per surface.
- Preserve exact technical casing for paths, refs, and contracts.
- Maintain WCAG 2.1 AA contrast across all 6 official themes.
