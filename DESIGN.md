# Monochrome Design System (`vercel-ds`)

A standalone, framework-free monochrome design system inspired by Vercel's black-and-white visual language. Built for reuse across web apps, dashboards, and docs.

## Semantic tokens (`tokens.css`)

| Token            | Light               | Dark                | Role                                                        |
| ---------------- | ------------------- | ------------------- | ----------------------------------------------------------- |
| `--canvas`       | `#FFFFFF`           | `#000000`           | Page and field background; text on solid ink buttons.       |
| `--surface`      | `#F5F5F5`           | `#141414`           | Grouped card fill and hover fill for outline/ghost actions. |
| `--line`         | `#E5E5E5`           | `#303030`           | Subtle 1px hairlines, dividers, and card borders.           |
| `--control-line` | `#828282`           | `#828282`           | Stronger 1px boundary for inputs, selects, and outlines.    |
| `--muted`        | `#595959`           | `#A3A3A3`           | Secondary copy, metadata, help text, and placeholders.      |
| `--ink`          | `#000000`           | `#FFFFFF`           | Primary text, primary button fill, and focus outline.       |
| `--ink-hover`    | `#292929`           | `#D6D6D6`           | Primary button hover fill.                                  |
| `--elevated`     | `#FFFFFF`           | `#141414`           | Modal dialogs and elevated overlay surfaces.                |
| `--backdrop`     | `rgb(0 0 0 / 0.45)` | `rgb(0 0 0 / 0.78)` | Modal backdrop scrim.                                       |
| `--radius`       | `6px`               | `6px`               | Buttons, inputs, and small controls.                        |
| `--radius-card`  | `8px`               | `8px`               | Surfaces, callouts, empty states, dialogs, and toasts.      |

Set `data-theme="dark"` on `<html>` to switch themes.

## Core rules

- **No accent hue:** Use contrast, weight, border strength, and distinct 16px SVG icons (`stroke-width: 1.35`) to show hierarchy and status.
- **Accessible by default:** Maintain at least 4.5:1 text contrast in both themes, `44px` minimum tap targets on interactive controls, visible field labels, and `2px solid var(--ink)` focus rings with `3px` offset.
- **Flat surfaces, 1px hairlines:** Group content with one tonal step (`--surface`) and a `1px solid var(--line)` border. Reserve shadows strictly for floating overlays (`<dialog>`, `.toast`).
- **Typography:** System sans (`--font-sans`) for copy; monospace (`--font-mono`) with `tabular-nums` for token values, metrics, and counters.
- **Motion:** Respect `prefers-reduced-motion: reduce`. Keep interactive transitions crisp (`140ms`–`180ms`, `cubic-bezier(0.23, 1, 0.32, 1)`).

## Components (`components.css`)

- **Controls:** `.button` (`.primary`, `.outline`, `.ghost`, `.icon-only`, `.sm`, `:disabled`), text/email/search inputs, `.select-wrap`, `textarea`, `.choice` (checkboxes & radios), `.switch` (`role="switch"`), `.badge` (default, `.attention`, `.subtle`), `.chip` (`aria-pressed`), `.tablist` / `.tab` / `.tabpanel`, `.progress-track` / `.progress-fill`, `.skeleton-card`.
- **Feedback & overlays:** `.callout` (default & `.strong`), `.accordion` (`<details>` / `<summary>`), `dialog.modal`, `.toast`, `.empty-state`.
- **Patterns:** `.data-table`, `.settings-list` / `.settings-row`, `.surface-card`.

Visual reference: [Vercel design reference](https://vercel.com/design.md).
