# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MRKT landing page is a Next.js 14 financial technology marketing website with A/B testing capabilities, built for a trading platform that provides AI-powered market insights.

## Development Commands

```bash
npm run dev    # Start development server on http://localhost:3000
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run ESLint
```

## Architecture

### Framework Stack
- **Next.js 14.2.0** with App Router and TypeScript
- **React 18** with Server Components (RSC) and SSR
- **Tailwind CSS** with shadcn/ui component library
- **PostHog** for analytics and A/B testing feature flags

### A/B Testing System
The landing page uses PostHog feature flags to control user experience:
- Feature flag: `landing-page-variant` 
- Variants: `"v1"` (original) and `"v2"` (new design)
- Development defaults to v1, production uses PostHog flags
- Main A/B test logic in `app/(marketing)/page.tsx`

### Key Directories
- `app/(marketing)/` - Main landing page with A/B test variants
- `app/(auth)/` - Authentication pages (login, signup, signin)
- `app/blog/` - Blog system with dynamic routing
- `app/components/` - App-level shared components
- `components/ui/` - shadcn/ui component library
- `components/magicui/` - Advanced animated components
- `components/landing/` - Landing page section components

### Analytics Integration
All CTAs should use the `redirectToAuth()` function from `lib/utils.ts` for proper PostHog tracking with variant attribution. The function automatically includes the current A/B test variant in analytics events.

### Styling Approach
- Utility-first Tailwind CSS with custom design tokens
- Dark mode as primary theme via `next-themes`
- Component composition using shadcn/ui patterns
- Responsive design with mobile-first approach

### Environment Requirements
The app requires several environment variables for full functionality:
- PostHog API keys and host
- Klaviyo API key for email marketing
- Various tracking service keys (Meta Pixel, etc.)

### Landing Page Structure
Standard marketing funnel with these sections: Hero → Problem → Features → Testimonials → Pricing → FAQ → CTA → Support

### Code Patterns
- TypeScript throughout with absolute imports (`@/`)
- Server Components by default, Client Components marked with `"use client"`
- Form validation using React Hook Form + Zod
- Component props interfaces for type safety