# Delfines Collection Hotel — Website Design Decisions & Style Guide

**Status:** Demo design brief  
**Project:** Delfines Collection Hotel by Mercure, Santa Cruz de la Sierra  
**Audience:** Design and development team  
**Language:** Spanish first; structure should support English  
**Creative direction:** Aqua Viva × ROMEO Collection × Apple product storytelling

## 1. Vision

Create a cinematic, elegant hotel website that feels like discovering a carefully designed place. A guest should be able to experience the atmosphere of Delfines through architecture, rooms, the rooftop and the city, while always knowing how to check availability or make an inquiry.

The demo is a polished representation of the real property. It is not a game, a simulated 3D walkthrough, or a presentation of invented spaces. The motion should feel precise and natural: expressive enough to reward exploration, quiet enough to make the hotel the focus.

### Desired impression

- Modern hospitality with warmth and confidence.
- Architectural, editorial and immersive.
- Premium without implying amenities the hotel does not offer.
- Visually ambitious and effortless to navigate.

## 2. Reference DNA

| Reference | Contribution to the design | Apply to Delfines |
| --- | --- | --- |
| [Aqua Viva](https://aqua-viva-resort.vercel.app/) | Cinematic photography, editorial layouts, water, scroll-driven pacing | Rooftop sequence, visual transitions, immersive section composition |
| [ROMEO Collection](https://theromeocollection.com/en/) | Contemporary architectural luxury and curated imagery | Facade framing, restrained layouts, typography, confident image selection |
| [Apple MacBook Pro](https://www.apple.com/kr/macbook-pro/) | Product storytelling and responsive scroll choreography | Reveal one hotel feature at a time, large typography, clear actions and precise transitions |

These are creative references, not templates to reproduce. Delfines must retain its own identity and use imagery representative of the property.

## 3. Audience and goals

**Primary audiences:** business and leisure travelers considering a stay in Santa Cruz; prospective guests comparing the hotel with alternatives.

**Primary action:** check availability / reserve using an approved booking destination.  
**Secondary actions:** explore rooms, see the rooftop and amenities, understand the location, contact the hotel.

**Demo goal:** demonstrate visual direction and the intended guest journey to the client. Do not imply that live prices, room availability, payments or confirmations are connected unless they actually are.

## 4. Brand identity

### Logo

Use the user-provided `Delfines_logo_provided.webp` as the reference for the complete Delfines Collection Hotel by Mercure mark. It is 624 × 624 pixels, with a white background; it is not a transparent or vector master.

- Preserve proportions, recognizable mark, wording, and co-branding.
- Display the complete supplied mark on a light surface where it remains legible. Do not stretch, recolor, redraw or crop the brand mark for production without approval.
- For dark backgrounds, use a light logo container until an approved transparent light version is available.
- Keep clear space around the mark. Avoid setting it over busy photography.
- Request official SVG or high-resolution transparent logo files, approved variants and Mercure co-branding rules before production.

### Proposed color palette

These are **working interface colors inspired by the supplied logo**, not official brand values. Verify against the client's brand guide.

| Token | Value | Intended use |
| --- | --- | --- |
| `--color-ink` | `#17144E` | Navy typography, dark backgrounds, controls |
| `--color-accent` | `#F4B900` | Selective yellow accents, focus details |
| `--color-paper` | `#FAF9F6` | Warm primary background |
| `--color-surface` | `#FFFFFF` | Cards, logo surfaces, booking panel |
| `--color-text` | `#1F2024` | Main body copy on light surfaces |
| `--color-muted` | `#5D626A` | Secondary copy; check contrast at actual size |
| `--color-divider` | `#DDDCD6` | Subtle borders and separators |

**Use:** approximately 70% light neutrals, 20–25% imagery and dark areas, and 5–10% yellow as a starting art-direction balance, not a rigid layout rule. Yellow is a brand accent; avoid using small white text on yellow. Use dark text on a yellow action only after checking contrast.

### Typography

Choose one clean sans-serif family with good Spanish accents and multiple weights. **Recommended starting point:** Inter or another properly licensed, locally hosted equivalent. Use system sans-serif as fallback. The supplied logo remains an image; do not try to recreate its lettering with a substitute font.

| Role | Desktop starting range | Mobile starting range | Treatment |
| --- | --- | --- | --- |
| Hero headline | 64–100 px | 40–58 px | Semibold, tight but readable line height |
| Section headline | 44–72 px | 32–42 px | Short, confident, generous spacing |
| Introductory copy | 20–24 px | 18–20 px | Normal weight, short lines |
| Body | 16–18 px | 16–18 px | Comfortable reading, line-height ~1.5–1.65 |
| Labels | 12–14 px | 12–14 px | Medium weight; use uppercase sparingly |

Use fluid sizing with `clamp()`. Prefer a limited set of type sizes and avoid very thin text over imagery. Pair very large statements with short, precise copy rather than filling every section with text.

## 5. Layout and composition

- Desktop content max-width: approximately 1440 px, with fluid horizontal margins.
- Use an underlying 12-column desktop grid; adapt to a 4-column structure on mobile.
- Full-bleed media can extend beyond the content grid. Keep navigation and readable content aligned.
- Generous vertical rhythm: roughly 96–160 px between major desktop sections, 64–96 px on mobile, adjusted to content.
- Treat images like architectural compositions: preserve clean lines, focus on real rooms and avoid arbitrary crops.
- Mix full-bleed sections with quiet editorial panels. Avoid placing every feature in identical cards.
- Use rounded corners sparingly; a subtle 12–20 px radius suits controls or image panels. Prefer crisp, clean geometry for major compositions.
- Gradients may improve readability over photography, but should remain subtle and consistent.

## 6. Homepage narrative

### 6.1 Navigation and hero — arrival

**Purpose:** establish identity and location immediately.

**Visual:** real facade photo, treated with a slow scale or reveal. Use a proper video only if real hotel footage is obtained and approved.  
**Copy direction:** “Por encima de la ciudad. Cerca de todo.” This is draft copy for client review, not an approved slogan.  
**Controls:** logo, navigation, language selector, and a prominent **Reservar** action.  
**Interaction:** initial content should be visible immediately; use an optional short entrance reveal that can be skipped by reduced-motion users.

### 6.2 A place in Equipetrol — positioning

A calm, light section with a short statement such as “Tu espacio en el corazón de Equipetrol.” Pair a large architectural image with a concise introduction. Reveal text and image as separate, gentle movements tied to scrolling.

### 6.3 Rooms — comfort in focus

Use the real room photographs in a carefully curated sequence. On desktop, one large image and one short text block per view; on mobile, stack them with simple swipe or conventional scrolling.  

- Suggested title: “Espacios para sentirte bien.”
- Include real room names and details only after confirmation.
- Use image reveals and modest parallax to add depth.
- **Ver habitaciones** leads to room details or a clearly marked demo panel.

### 6.4 Rooftop — signature visual moment

Feature the actual rooftop photo in a full-bleed section. Suggested line: “Una pausa sobre Santa Cruz.” Use a subtle water shimmer, gentle image scaling or an abstract transition to create atmosphere. Generic stock water is a texture, not footage of the hotel's pool.

### 6.5 Breakfast and hospitality

Use the authentic breakfast image in a warmer, editorial section. Keep the language specific and avoid suggesting unverified services or included benefits. Section can link to details after client confirmation.

### 6.6 Location — Santa Cruz and Equipetrol

Use a Santa Cruz aerial video or still for city context, paired with a simple location block. Identify the city footage as illustrative where needed; it is not verified as the hotel's view. Provide an approved map or directions link and confirmed address.

### 6.7 Closing reservation

End with a full-width image and a simple invitation, such as “Tu próxima estancia comienza aquí.” Provide **Consultar disponibilidad** and a secondary approved contact action. Demo flows must be visibly identified as such when they are not connected.

## 7. Interaction and motion

### Motion principles

1. Animation supports the story and makes content easier to understand.
2. Large compositions move slowly and smoothly; controls respond quickly.
3. Maintain stable, readable text and predictable scrolling.
4. One visual focal point per scene; do not animate all elements simultaneously.
5. Every interaction must be accessible without a mouse or hover.

### Motion system

| Interaction | Initial direction | Typical duration |
| --- | --- | --- |
| Text reveal | Fade in with 12–24 px upward movement | 500–800 ms |
| Image reveal | Fade or mask with gentle scale, e.g. 1.04 → 1 | 700–1200 ms |
| Section transition | Crossfade or subtle mask; preserve content position | 600–1000 ms |
| Button feedback | Color, border or slight scale change | 150–250 ms |
| Scroll-driven scene | Tie movement to section progress; allow ordinary scrolling | User-controlled |

Values are starting points for art direction and must be adjusted after device testing. Use restrained ease-out curves; avoid elastic bouncing, long forced waits, scroll hijacking and loud sound. No autoplay audio.

### Three.js / WebGL

Three.js is optional and should be used only if it improves a specific moment. Good candidates: a restrained water reflection, depth on a verified hotel photo, or a subtle architectural transition. The primary information, images, navigation and booking action must remain usable without WebGL.

Respect `prefers-reduced-motion`: show final content directly, remove scroll-linked transforms and continuous effects, and preserve all navigation. On touch devices use tap/swipe alternatives; never require hover.

## 8. Components

### Header

A minimal header with logo, section navigation, language switch and booking action. It may become compact on scroll, without obstructing content. Keep the logo readable; do not animate it continuously.

### Buttons and links

- Primary: navy or approved yellow treatment with high-contrast text; label **Reservar** or **Consultar disponibilidad**.
- Secondary: subtle outline or text link for **Explorar habitaciones** / **Ver ubicación**.
- Maintain visible keyboard focus, clear hover/active/disabled states and touch targets of at least 44 × 44 CSS pixels.
- Keep CTA labels descriptive and consistent.

### Room panels

Use consistent image ratios within a comparison view, but do not force all homepage visuals into the same card. Show only confirmed room details. Provide meaningful alt text and accessible controls.

### Booking and contact

The demo can link to an approved existing reservation flow or display a clearly identified non-functional concept. Do not create fake availability, prices, successful reservations or payment confirmations. Confirm integration and destination with the client before launch.

## 9. Asset mapping and provenance

The companion `Delfines_Demo_Creative_Assets.zip` contains the following files:

| Section | File | What it represents | Use notes |
| --- | --- | --- | --- |
| Branding | `Delfines_logo_provided.webp` | Logo provided by the user | White background; request approved transparent/vector masters |
| Hero | `hotel-photos/facade.jpg` | Hotel facade from Accor listing | Genuine property listing image; confirm permission and current appearance |
| Welcome | `hotel-photos/reception.jpg` | Hotel reception from Accor listing | Genuine listing image; confirm rights |
| Rooftop | `hotel-photos/pool-rooftop.jpg` | Hotel rooftop pool from Accor listing | Actual hotel image according to source; confirm current presentation |
| Rooms | `hotel-photos/room-king.jpg`, `room-double.jpg`, `room-balcony.jpg` | Room images from Accor listing | Confirm room category names before assigning labels |
| Breakfast | `hotel-photos/breakfast.jpg` | Breakfast image from Accor listing | Confirm current offer; don't assert inclusions |
| Rooftop alternate | `hotel-photos/pool-alternate.jpg` | Pool image from a hotel listing | Confirm rights and current property details |
| City | `stock-video/santa-cruz-aerial-15962884.mp4`, `santa-cruz-aerial-15962893.mp4` | Santa Cruz footage from Pexels | City context only; not verified as hotel view |
| Abstract detail | `stock-video/water-ripples-34341666.mp4` | Generic Pexels pool water | Not the hotel; portrait 360 × 640, suitable as rough reference only |

The ZIP README contains individual source links and dimensions. Pexels content is subject to its [license](https://www.pexels.com/license/); verify hotel image rights and client authorization before publication. A [video labeled Delfines Collection](https://www.youtube.com/watch?v=o6aaqOAauCo) is a reference only; the footage and reuse permission are unverified.

## 10. Responsive, accessibility and performance

- Design mobile first and test small phones, tablets and desktop. Maintain the same brand quality at each size.
- Images: responsive sizes, modern formats where supported, crop deliberately, use descriptive alt text, and reserve dimensions to avoid layout shifts.
- Video: muted, plays inline, load only when needed; use a poster and still-image fallback. Avoid downloading multiple large clips immediately.
- Text and controls: target WCAG AA contrast, clear visible focus, semantic headings, keyboard operation and usable touch targets.
- Motion: support reduced motion and avoid effects that interfere with reading, keyboard focus or browser scrolling.
- Performance: prioritize initial hero content and fonts; defer nonessential animation and 3D; compress assets; test on a representative mid-range phone and slow network. Review Core Web Vitals using real device data when available.
- Do not embed a low-resolution stock clip as a large hero. Request higher-quality hotel assets or use a real still with restrained movement.

## 11. Suggested implementation

- **Frontend:** Next.js + React + TypeScript; a component-based architecture is suitable for the demo.
- **Styling:** CSS variables and either CSS modules or Tailwind; preserve the token system above.
- **Animation:** GSAP + ScrollTrigger or an equivalent library for selective scroll choreography. Use CSS transitions for simple UI feedback.
- **3D:** Three.js / React Three Fiber only for the selected effect if justified; lazy-load it with a static fallback.
- **Media:** locally optimized images and short, compressed media; maintain an asset manifest with provenance.
- **Content:** keep copy and room data separate from presentation so approved details can be changed without redesign.

Libraries are recommendations, not a requirement to add complexity. Final booking integration, hosting, CMS and live backend are outside the visual demo unless separately defined.

## 12. Review criteria

A successful demo should:

- Immediately communicate Delfines' identity and location.
- Feel cinematic and elegant without looking like a game.
- Use authentic hotel images for the actual property and clearly distinguish illustrative footage.
- Present rooms, rooftop, breakfast and location as distinct visual moments.
- Keep booking visible and make demo-only actions clear.
- Remain readable, usable and visually polished on mobile and desktop.
- Work with reduced motion and without WebGL.
- Be ready for client feedback on copy, brand application, imagery and approved reservation destination.

## 13. Client confirmations before production

1. Provide official brand assets and Mercure co-branding rules.
2. Confirm rights for photographs, videos and brand assets.
3. Provide approved room names, current amenities, contact details, address, languages and booking link.
4. Provide original high-resolution photography/video, including rooftop footage, if available.
5. Approve messaging, design, booking behavior and any integrations.
