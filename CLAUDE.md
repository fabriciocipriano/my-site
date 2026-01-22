# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16.1.2 portfolio/personal website built with React 19, TypeScript, and Tailwind CSS 4. The project uses the App Router architecture with the `src/` directory structure.

## Package Manager

This project uses **Yarn 1.22.22** as specified in the `packageManager` field. Always use `yarn` commands, not npm.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
yarn dev

# Build for production
yarn build

# Start production server
yarn start

# Run ESLint
yarn lint
```

## Architecture

### Directory Structure

- `src/app/` - Next.js App Router pages and layouts
  - `_components/` - Components scoped to specific routes (e.g., Banner for home page)
- `src/components/` - Shared/reusable components across the application
- `src/config/` - Configuration files (e.g., font configurations)
- `src/fonts/` - Local font files (Mortend, Satoshi)
- `public/` - Static assets

### Font System

The project uses a centralized font configuration in `src/config/fonts.ts`:
- **Google Fonts**: Geist Sans and Geist Mono (variable fonts)
- **Local Fonts**: Mortend (bold display font) and Satoshi (primary UI font with multiple weights)

All fonts are configured as CSS variables and applied globally in the root layout. The fonts are:
- `--font-satoshi` - Primary UI font (default sans)
- `--font-mortend` - Display/heading font
- `--font-geist-sans` - Alternative sans font
- `--font-geist-mono` - Monospace font

Use the `font-mortend` Tailwind class to apply the Mortend font for headings/CTA buttons.

### Styling & Design System

The project uses Tailwind CSS 4 with a comprehensive design system defined in `src/app/globals.css`:

**Color Palette:**
- Primary colors: 5 shades of purple/blue (`primary-lighest` through `primary-darkest`)
- Secondary colors: 5 shades of green (`secondary-lighest` through `secondary-darkest`)
- Shades: 10-step grayscale (`shades-0` through `shades-900`)
- System colors: success (green), warn (yellow), error (red)
- Gradients: `--gradient-liner-blue`, `--gradient-liner-green`, `--gradient-radial-green`

All colors are available as Tailwind utilities (e.g., `text-primary-light`, `bg-secondary-dark`).

**Custom CSS Variables:**
- Use `var(--gradient-liner-blue)` for blue gradient backgrounds (inline style)
- Default transition: 700ms ease on all links and buttons

### Layout Components

**Center Component** (`src/components/Center.tsx`):
- A wrapper component for consistent max-width container (7xl = ~80rem)
- Provides horizontal padding (5%) and auto-centering
- Usage: `<Center className="additional-classes">content</Center>`

### Path Aliases

Use `@/*` to import from the `src/` directory:
```typescript
import Header from "@/components/Header";
import { satoshiFont } from "@/config/fonts";
```

### Component Organization

- Page-specific components go in `src/app/_components/` when only used in that route
- Shared components across multiple pages go in `src/components/`
- The Header component is shared and used globally

### TypeScript Configuration

- Strict mode enabled
- JSX uses `react-jsx` transform (no need to import React in component files)
- Path alias `@/*` maps to `src/*`
