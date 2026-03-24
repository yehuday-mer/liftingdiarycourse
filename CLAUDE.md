# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application called "liftingdiarycourse" built with the App Router, React 19, TypeScript, and Tailwind CSS 4. The project uses the newer Tailwind CSS PostCSS integration and Clerk for authentication.

## 🚨 CRITICAL: Documentation-First Development

**BEFORE generating ANY code, ALWAYS refer to the relevant documentation files in the `/docs` directory.**

The `/docs` directory contains authoritative reference documentation for all technologies, libraries, and frameworks used in this project. When implementing features or making changes:

1. **First**: Check if relevant documentation exists in `/docs` for the technology/library you're working with
2. **Read**: Review the documentation file thoroughly to understand current best practices and patterns
3. **Apply**: Generate code that strictly follows the patterns and guidelines from the documentation
4. **Never**: Generate code based on outdated patterns or general knowledge without consulting project docs first

This ensures all generated code uses up-to-date, project-approved patterns and prevents the introduction of deprecated or incorrect implementations.

- /docs/ui.md
- /docs/data-fetching.md
- /docs/auth.md
- /docs/data-mutations.md
- /docs/server-components.md

## Build & Development Commands

- `npm run dev` - Start development server (port 3000)
- `npm run build` - Production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

This is a Next.js 16 project using the **App Router** (not Pages Router) with TypeScript and Tailwind CSS 4.

- **`src/app/`** - App Router directory (layouts, pages, and future API routes)
- **`public/`** - Static assets
- Server Components are the default; use `'use client'` directive for client components
- Path alias: `@/*` maps to `./src/*`

## Authentication

Clerk is integrated via `@clerk/nextjs`. Keys are stored in `.env.local` (excluded from git).

- **`src/middleware.ts`** — `clerkMiddleware()` runs on all routes
- **`app/layout.tsx`** — `<ClerkProvider>` wraps the app; header includes `<SignedIn>`, `<SignedOut>`, `<UserButton>`, `<SignInButton>`, `<SignUpButton>`
- Import auth utilities from `@clerk/nextjs` (client) or `@clerk/nextjs/server` (server/async)
- Use `async/await` with `auth()` from `@clerk/nextjs/server` in Server Components

## Key Conventions

- **TypeScript strict mode** is enabled
- **Tailwind CSS 4** with `@tailwindcss/postcss` for styling
- **ESLint 9** flat config with Next.js Core Web Vitals and TypeScript rules
- Geist font family loaded via `next/font`
- Dark mode supported via CSS custom properties (`--background`, `--foreground`)
