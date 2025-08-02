# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Development Server

```bash
npm run dev        # Start development server on port 29050
npm run start      # Alternative start command (same as dev)
```

### Build & Production

```bash
npm run build      # Build for production (runs vite build && tsc)
npm run serve      # Preview production build
```

### Testing

```bash
npm run test       # Run tests with Vitest
```

### Code Quality

```bash
npm run lint       # Run ESLint
npm run format     # Run Prettier
npm run check      # Format with Prettier and auto-fix ESLint issues
```

## Project Architecture

### Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite with TypeScript paths support
- **Routing**: TanStack Router (file-based routing)
- **UI Framework**: Chakra UI v3 with Emotion
- **Styling**: Tailwind CSS v4 (alongside Chakra UI)
- **Theme Management**: next-themes for dark/light mode
- **Testing**: Vitest with React Testing Library and jsdom
- **Package Manager**: Uses Bun (note: bun.lock present)

### Project Structure

```
src/
├── components/
│   ├── ui/           # Chakra UI providers and base components
│   ├── header.tsx    # Main header component
│   ├── footer.tsx    # Main footer component
│   └── main-layout.tsx # Layout wrapper with header/footer
├── routes/           # File-based routing (TanStack Router)
│   ├── __root.tsx    # Root layout route
│   └── index.tsx     # Home page route
├── main.tsx          # App entry point
├── routeTree.gen.ts  # Auto-generated route tree
└── styles.css        # Global styles
```

### Key Architecture Patterns

#### Routing System

- Uses TanStack Router with file-based routing
- Routes are defined in `src/routes/` directory
- Route tree is auto-generated in `routeTree.gen.ts`
- Root layout defined in `__root.tsx` wraps all pages with `MainLayout`

#### Layout Architecture

- `MainLayout` component provides consistent header/footer structure
- Uses Chakra UI's `chakra.main` for main content area
- Layout is applied at the root route level

#### UI Component System

- Chakra UI v3 as primary component library
- Custom UI components in `src/components/ui/`
- Supports dark/light mode via `next-themes` and Chakra's ColorModeProvider
- Tailwind CSS available for additional styling needs

#### Build Configuration

- Vite configuration includes TanStack Router plugin with auto code splitting
- TypeScript path aliases: `@/*` maps to `./src/*`
- Test environment configured for jsdom with globals enabled

### Development Notes

- Port 29050 is the default development server port
- Build process runs both Vite build and TypeScript compilation
- ESLint uses @tanstack/eslint-config configuration
- Project uses React 19 with modern concurrent features
