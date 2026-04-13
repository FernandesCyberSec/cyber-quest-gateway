# CyberStart Student — Architecture

## Project Structure

```
src/
├── shared/                    # Shared code across features
│   ├── components/            # Reusable UI components (ErrorBoundary, SkipLink, ThemeToggle)
│   ├── hooks/                 # Custom hooks (useDataFetch, useLang)
│   ├── lib/                   # Utilities, constants, validation
│   └── types/                 # TypeScript interfaces and global types
├── store/                     # Global state management (Zustand)
├── components/                # App-level components (AppLayout, Sidebar, Quiz, Flashcard)
│   └── ui/                    # shadcn/ui primitives
├── contexts/                  # React Context providers (Language)
├── pages/                     # Route-level page components
├── hooks/                     # Legacy hooks (migrating to shared/hooks)
├── lib/                       # Legacy utilities
└── integrations/              # External service integrations (Supabase)
```

## Key Patterns

### Data Flow
- JSON data files in `/public/` (quiz, flashcard, command databases)
- Fetched via `useDataFetch` hook with Zod validation
- State managed locally in components or globally via Zustand

### Validation
- All external data validated with Zod schemas (`src/shared/lib/validation.ts`)
- HTML sanitized via `sanitizeHtml()` for PDF generation
- Quiz questions validated before rendering

### Internationalization
- Bilingual (PT/EN) via `LanguageContext`
- `useLang()` hook provides `t(pt, en)` helper
- All user-facing strings are bilingual

### State Management
- **Zustand** for global UI state (theme, preferences)
- **React Context** for language
- **Local state** for component-specific data (quiz progress, flashcard index)

### Performance
- Route-level code splitting via `React.lazy()` + `Suspense`
- `React.memo()` on heavy components
- Data validated once on fetch, cached in state

### Security
- Content Security Policy via meta tags
- Input validation with Zod
- HTML sanitization for generated content
- No secrets exposed in frontend code

### Accessibility (WCAG 2.1 AA)
- Skip link for keyboard navigation
- ARIA attributes on interactive elements
- Focus management in modals
- Reduced motion support
- Minimum 4.5:1 contrast ratio

## Technology Stack
- **Framework**: React 18 + TypeScript (strict mode)
- **Styling**: Tailwind CSS v3 + shadcn/ui
- **State**: Zustand + React Context
- **Build**: Vite 5
- **Testing**: Vitest + React Testing Library
- **CI/CD**: GitHub Actions
