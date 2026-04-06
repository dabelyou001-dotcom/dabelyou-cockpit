```markdown
# Design System: The Executive Cockpit

## 1. Overview & Creative North Star
**Creative North Star: "The Precision Aviator"**

This design system moves away from the cluttered density of traditional dashboards toward a "High-Performance Sanctuary." Inspired by luxury aerospace instrumentation and Swiss editorial design, the system prioritizes clarity, atmospheric depth, and authoritative calm. 

We break the "template" look by eschewing rigid borders in favor of **Tonal Layering**. The interface should feel like a physical stack of high-end materials—frosted glass, brushed aluminum, and weighted cardstock—arranged with intentional asymmetry to guide the eye toward critical mission data.

---

## 2. Colors & Surface Architecture

### The "No-Line" Rule
To maintain a premium "Cockpit" feel, **1px solid borders are prohibited for sectioning.** Boundaries are defined exclusively through background shifts. For example, a `surface-container-low` component sits on a `surface` background, creating a natural edge through contrast rather than a line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Hierarchy is achieved by "stepping" through the surface tiers:
- **Base Level (`surface`):** The main cockpit floor.
- **Primary Workspaces (`surface-container-low`):** Large structural sections.
- **Active Modules (`surface-container-lowest`):** Use the whitest value to make "cards" pop against the slightly gray background, signifying actionable focus.
- **Instrument Wells (`surface-container-high`):** For recessed elements like search bars or inactive utility panels.

### The AI Signature (Gold)
The `primary` gold (`#775a18`) and its container (`#c9a55c`) are reserved exclusively for AI-augmented insights and "Pilot Assistance." Use this sparingly to ensure it maintains its authoritative status.

### Glass & Gradients
Apply a `backdrop-blur` (20px+) to navigation bars and floating modals. Use a subtle linear gradient on primary action buttons—transitioning from `primary` to `primary-container`—to provide a metallic, tactile "soul" that flat colors lack.

---

## 3. Typography: The Editorial Edge
The typography system uses **San Francisco** (System) to leverage its inherent legibility and professional associations.

- **The "Command" Header:** `headline-sm` or `title-lg` must be set in **Bold All-Caps** with `letter-spacing: 0.05em`. This mimics cockpit labels and high-end watch faces.
- **Data Precision:** Use `font-variant-numeric: tabular-nums` for all time-based and numerical data to ensure columns align perfectly in high-performance views.
- **Hierarchy:** 
    - **Display-LG/MD:** Reserved for "Mission Totals" or hero metrics.
    - **Title-SM:** The workhorse for card titles.
    - **Body-MD:** High-readability weight for task descriptions.
    - **Label-SM:** The "Sub-instrument" level, used for metadata and tags.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved by "stacking" surface tiers. To lift a card, do not reach for a shadow first; instead, place a `surface-container-lowest` (#ffffff) card onto a `surface-container-low` (#f3f3f8) background.

### Ambient Shadows
When an element must "float" (e.g., a context menu or a floating action button), use a **Cognitive Shadow**:
- **Blur:** 32px – 64px.
- **Opacity:** 4% – 8%.
- **Tint:** Use a dark blue-tinted version of `on-surface` rather than pure black to keep the "air" in the design.

### The "Ghost Border" Fallback
If a container lacks sufficient contrast (e.g., on a low-end display), use a **Ghost Border**: `outline-variant` at **15% opacity**. Never use a 100% opaque stroke.

---

## 5. Components

### Buttons & Pills
- **Primary Command:** Pill-shaped (`full` roundedness). Use the Gold gradient.
- **Secondary/Status:** Pill-shaped with `secondary-container` backgrounds. 
- **Semantic Tags:** Used for "Flight Status" (e.g., Deep Work, Urgent). These use high-chroma semantic tokens (Purple, Orange, Red) but at 10% opacity for the background, with 100% opacity text.

### The "Glass" Nav Bar
The top navigation must use a semi-transparent `surface` color with a heavy blur. This allows the content to bleed through as the pilot scrolls, maintaining a sense of spatial awareness.

### Cards & Lists
- **No Dividers:** Lists within cards are separated by vertical white space (use the `md` or `lg` spacing tokens). 
- **The "Well" Layout:** Instead of a border, nest a `surface-container-high` list item inside a `surface-container-lowest` card to show selection or "active" state.

### Flight Controls (Inputs)
- **Input Fields:** Use the `surface-container-high` as the background. No border. On focus, transition the background to `surface-container-lowest` and apply a subtle "Ghost Border" of the Gold `primary` color.

---

## 6. Do’s and Don’ts

### Do
- **Do** use `tabular-nums` for any data that changes frequently (timers, stock, counts).
- **Do** allow for "Asymmetric Breathing Room." Not every card needs to be the same height; let the content dictate the verticality.
- **Do** use the `primary_container` (#C9A55C) for AI icons and suggested actions to differentiate human vs. machine input.

### Don't
- **Don't** use 1px lines to separate content. Use a 16px or 24px gap instead.
- **Don't** use standard "drop shadows" with 2px blurs. They look cheap and "web-like."
- **Don't** use pure black (#000000). Use `on-surface` (#1a1c1f) for all text to maintain the sophisticated gray-scale balance.
- **Don't** crowd the interface. If the "Cockpit" feels cluttered, increase the background `surface` area. A luxury flight deck is spacious.