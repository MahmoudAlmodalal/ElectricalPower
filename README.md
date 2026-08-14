# VoltGrid Energy

**VoltGrid Energy** is a premium static landing page for an electric power operating system. The interface translates complex grid infrastructure into a clear visual language built around warm ivory, charcoal ink, and the signature **Volt Lime** accent.

The repository is intentionally named `voltgrid-energy` to communicate the product category and brand direction at a glance. It is built with React, Vite, Tailwind CSS, and GitHub Actions for GitHub Pages.

## Local development

```bash
pnpm install
pnpm dev
```

The application is a single-page experience with responsive navigation, anchor-based section routing, interactive CTA buttons, a signal-room dashboard illustration, and generated visual assets served through project asset storage.

## Production build

```bash
pnpm check
pnpm build
```

The workflow in `.github/workflows/deploy-pages.yml` builds the static site and publishes the Vite output to GitHub Pages whenever changes are pushed to `main`.

## GitHub Pages setup

Create a GitHub repository named `voltgrid-energy`, push this project to the `main` branch, and enable **GitHub Actions** as the Pages deployment source under **Settings → Pages**. The included workflow requests the Pages write permissions and publishes the generated `dist/public` directory automatically.

## Brand system

The design direction is **Gridline Verde**, a Swiss industrial editorial system with asymmetric layouts, grid annotations, short signal-like transitions, and a restrained palette. Typography uses Space Grotesk for display text and DM Sans for interface copy. The signature brand color is `#C6F135`.
