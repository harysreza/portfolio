# 3D scroll redesign

Requested by Hariz on 2026-12-25. Third direction: a combination of two references, the Vesper scroll tunnel and the Horizon hero, without code from either.

**Audience (assumed):** recruiters and potential clients.

**Design read:** portfolio for recruiters and clients, cinematic dawn landscape, ENERGY 3 / RHYTHM 3 / MOTION 3.

## Approaches
- **CSS 3D + framer-motion (chosen):** already installed; ridges and cards are flat planes.
- **Three.js:** richer light and particles, but a heavy download for flat shapes.

## Page
Flight (hero and projects in one shot), projects, about, skills, contact. Old section URLs redirect to anchors. No articles, contact form, testimonials, statistics or theme switch.

## Decisions and reasons
- Setting: dawn over the mountains around Bandung, where Hariz lives. The far ridge follows the long flat top of Tangkuban Perahu.
- From Vesper: project cards approach from the vanishing point on alternating sides. From Horizon: the camera flies over layered ridges towards the sun.
- One camera drives scenery and cards, so the hero and the projects are one movement.
- Only the first three projects fly past, which keeps the scroll short. The project list shows all of them.
- The project list scrolls sideways in an endless loop, so extra projects do not make the page longer. Previous and Next buttons or a swipe move it; the mouse wheel always scrolls the page, which keeps navigation predictable.
- Colour: night blue, dusk blue and rose are one dawn sky; apricot, the sunlight, is the only accent. The sky gradient and the sun's glow depict light and are not used on interface elements.
- Dark page: the story starts before sunrise and ends with the sun up at Contact.
- Display type: Big Shoulders, tall and heavy like the ridges. Body: Plus Jakarta Sans, rooted in Indonesia.
- Motif: ridge lines divide sections, skills are stacked strata, and jobs climb towards the current one.
- Photo: duotone of night blue and apricot, as if lit by the same sun.

## Accessibility
Reduced motion shows the still landscape and goes straight to the project list. Flying cards are decorative duplicates; the caption button and the project list carry the keyboard and screen reader path.
