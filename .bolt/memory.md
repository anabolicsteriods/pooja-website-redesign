# Project memory

## Product intent & audience

- Restaurant website redesign for **Pooja Exotic Indian Cuisine** (poojacuisine.com)
- Existing site felt dated; goal is a fresh, modern, trendy redesign
- Primary target: **younger audience** while retaining the restaurant's identity and heritage
- Restaurant established **1988** (35+ years); emphasizes clay tandoor, fresh-ground spices, inclusive dining

## Brand personality & voice

- Bold and editorial but warm and inviting
- Heritage-forward messaging (35+ years, since 1988) blended with contemporary presentation
- Dish names kept authentic (butter chicken, pani puri, biryani, etc.)

## Visual design & UX direction

- **Palette:** dark charcoal base with warm spice-inspired accent colors
- **Typography:** Fraunces display serif for headlines
- **Layout:** full-screen hero with slow image zoom; asymmetric gallery with hover-zoom; scrolling dish marquee strip
- **Interactions:** scroll-reveal animations, hover micro-interactions, filterable menu tabs (Signature, Vegetarian, Tandoor, Street Food, Biryani)
- **Components:** Navbar, Hero, About (with value pillars), Menu (filterable), Gallery, Testimonials, FAQ accordion, Contact (with Google Map embed), Footer
- **Responsive:** mobile to desktop
- **Imagery:** real restaurant photos reused (stock photo source unavailable)

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind CSS + Lucide React icons; `@/` path alias maps to `src/`
- Shared scroll-reveal hook created for reuse across sections
- Menu data centralized in `src/data/menu.ts` for easy single-place edits
- Hours displayed in `src/components/Contact.tsx` — marked as typical/placeholder
- Reused actual restaurant photography and published menu/prices instead of stock photos
- Build compiles cleanly with no errors

## Open questions & assumptions

- Actual operating hours may differ from displayed values — needs owner confirmation
- Menu items and prices reflect publicly published info — may need updates
- Real restaurant photos may need replacement with higher-resolution or professional shots
- No reservation system wired up yet — "Reserve" button is present but backend/integration status unknown
- Social media links assumed from public listings; may need verification