# VoltGrid Energy

**VoltGrid Energy** is a static landing-page concept for electric power monitoring. The interface translates complex grid infrastructure into a clear visual language built around warm ivory, charcoal ink, and the signature **Volt Lime** accent.

The React and Vite site presents an illustrative dashboard and project information. It does not connect to a grid, process live telemetry, or control equipment.

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1
```

The application is a single-page experience with responsive navigation, anchor-based section routing, keyboard-accessible section links, a signal-room dashboard illustration, and generated visual assets served through project asset storage.

## Production build

```bash
pnpm check
pnpm build
```

The workflow in `.github/workflows/deploy-pages.yml` builds the static site and publishes the Vite output to GitHub Pages whenever changes are pushed to `main`.

## GitHub Pages setup

The configured Pages base path is `/ElectricalPower/`. The default build publishes no analytics collector. An owner can opt in for production by providing both a public HTTPS `VITE_ANALYTICS_ENDPOINT` (base URL) and `VITE_ANALYTICS_WEBSITE_ID`. Leave both unset for a demo or preview.

## Brand system

The design direction is **Gridline Verde**, a Swiss industrial editorial system with asymmetric layouts, grid annotations, short signal-like transitions, and a restrained palette. Typography uses Space Grotesk for display text and DM Sans for interface copy. The signature brand color is `#C6F135`.
