# KaamSetu — Marketplace Prototype

> A responsive, India-focused freelancer marketplace prototype for clients, freelancers, and marketplace admins.  
> Frontend-only MVP — all data is fictional and persisted in browser `localStorage`.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
  - [App Router & Routing](#app-router--routing)
  - [State Management](#state-management)
  - [Design System & Tokens](#design-system--tokens)
  - [Validation](#validation)
- [User Flows](#user-flows)
  - [Public & Onboarding](#public--onboarding)
  - [Client Workspace](#client-workspace)
  - [Freelancer Workspace](#freelancer-workspace)
  - [Admin Console](#admin-console)
  - [Marketplace Interactions](#marketplace-interactions)
- [Component Inventory](#component-inventory)
- [Data Layer](#data-layer)
  - [Type System](#type-system)
  - [Mock Data & Seeding](#mock-data--seeding)
  - [localStorage Persistence](#localstorage-persistence)
  - [Marketplace State Hook](#marketplace-state-hook)
- [Configuration Files](#configuration-files)
- [Scripts](#scripts)
- [Demo Access](#demo-access)
- [Future Integration Seams](#future-integration-seams)
- [Important Disclaimers](#important-disclaimers)
- [License](#license)

---

## Overview

**KaamSetu** (Hindi: _कामसेतु_ — "bridge to work") is a human-first marketplace connecting thoughtful clients with verified independent professionals across India. This repository contains the **frontend-only prototype** — a fully interactive, multi-role MVP that demonstrates every core user flow using seeded fictional data and browser-local persistence.

### What's Included

| Area | Coverage |
|------|----------|
| **Public pages** | Landing page with hero, trust signals, how-it-works, demo switcher |
| **Auth** | Registration, login, role selection (client/freelancer), mock phone OTP verification |
| **Onboarding** | Client business profile, freelancer skill profile, KYC document submission, file upload UI |
| **Client workspace** | Explore freelancers, work requests, matches, chat, account & profile management |
| **Freelancer workspace** | Dashboard metrics, job lifecycle, chat, profile editing, earnings placeholder |
| **Admin console** | Dashboard overview, user/KYC management, request moderation, match management, reports/disputes, settings |
| **Marketplace interactions** | Request creation, matching (system/admin/interest), job state transitions, real-time-style chat, notifications, reviews, dispute flow, data reset |

### What's Intentionally Deferred

Real authentication, SMS/OTP delivery, Supabase database, file storage uploads, realtime WebSocket chat, email notifications, payments, and payouts.

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | [Next.js](https://nextjs.org/) (App Router, Turbopack) | 15.5.22 |
| **Language** | TypeScript | ^5 |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) v4 | ^4 |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) v4 (Radix Nova style) | ^4.15.0 |
| **Radix Primitives** | [Radix UI](https://www.radix-ui.com/) | ^1.6.7 |
| **Icons** | [Lucide React](https://lucide.dev/) | ^0.577.0 |
| **Forms** | [React Hook Form](https://react-hook-form.com/) + [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | ^7.83.0 / ^4.1.3 |
| **Validation** | [Zod](https://zod.dev/) | ^3.25.76 |
| **Theming** | [next-themes](https://github.com/pacocoursey/next-themes) | ^0.4.6 |
| **Toasts** | [Sonner](https://sonner.emilkowal.dev/) | ^2.0.7 |
| **OTP Input** | [input-otp](https://github.com/guilhermerodz/input-otp) | ^1.4.2 |
| **Utilities** | clsx, tailwind-merge, class-variance-authority, tw-animate-css | — |
| **Runtime** | React 19.1.0, React DOM 19.1.0 | 19.1.0 |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.x (20.x recommended)
- **npm** ≥ 9.x

### Install & Run

```powershell
# Navigate to the frontend directory
Set-Location frontend

# Install dependencies
npm install

# Start the dev server (Turbopack enabled)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Copy `.env.example` to `.env.local`. These variables are **not used** in the v1 prototype — they are placeholder seams for future Supabase integration:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_PHONE_PROVIDER=twilio
```

---

## Project Structure

```
frontend/
├── app/                          # Next.js App Router pages & layouts
│   ├── layout.tsx                # Root layout (Toaster, TooltipProvider, metadata)
│   ├── page.tsx                  # Public landing page
│   ├── globals.css               # Design tokens, Tailwind v4 theme, custom utilities
│   ├── favicon.ico
│   ├── auth/
│   │   └── page.tsx              # Register/Login, role selection, mock OTP
│   ├── onboarding/
│   │   └── page.tsx              # Role-aware onboarding router
│   ├── client/
│   │   ├── layout.tsx            # Client workspace shell
│   │   ├── page.tsx              # Client → Explore (default redirect)
│   │   ├── not-found.tsx         # Client 404
│   │   └── [section]/
│   │       └── page.tsx          # Dynamic: explore, requests, chats, account
│   ├── freelancer/
│   │   ├── layout.tsx            # Freelancer workspace shell
│   │   ├── page.tsx              # Freelancer → Dashboard (default redirect)
│   │   ├── not-found.tsx         # Freelancer 404
│   │   └── [section]/
│   │       └── page.tsx          # Dynamic: dashboard, jobs, chats, profile, earnings
│   └── admin/
│       ├── layout.tsx            # Admin workspace shell
│       ├── page.tsx              # Admin → Dashboard (default redirect)
│       ├── not-found.tsx         # Admin 404
│       └── [section]/
│           └── page.tsx          # Dynamic: dashboard, users, requests, matches, reports, settings
│
├── components/
│   ├── ui/                       # shadcn/ui primitives (24 components)
│   │   ├── alert.tsx             # Alert banners
│   │   ├── avatar.tsx            # User avatars
│   │   ├── badge.tsx             # Status badges
│   │   ├── button.tsx            # Button variants (CVA)
│   │   ├── card.tsx              # Card, CardHeader, CardContent, CardFooter
│   │   ├── checkbox.tsx          # Checkbox input
│   │   ├── dialog.tsx            # Modal dialogs
│   │   ├── dropdown-menu.tsx     # Dropdown menus
│   │   ├── input.tsx             # Text input
│   │   ├── input-otp.tsx         # OTP code input (6-digit)
│   │   ├── label.tsx             # Form labels
│   │   ├── progress.tsx          # Progress bars
│   │   ├── radio-group.tsx       # Radio button groups
│   │   ├── scroll-area.tsx       # Custom scrollbars
│   │   ├── select.tsx            # Select dropdowns
│   │   ├── separator.tsx         # Visual separators
│   │   ├── sheet.tsx             # Slide-out panels
│   │   ├── sonner.tsx            # Toast notifications
│   │   ├── spinner.tsx           # Loading spinner
│   │   ├── switch.tsx            # Toggle switches
│   │   ├── table.tsx             # Data tables
│   │   ├── tabs.tsx              # Tab navigation
│   │   ├── textarea.tsx          # Text area input
│   │   └── tooltip.tsx           # Hover tooltips
│   │
│   ├── layout/                   # App chrome & navigation
│   │   ├── app-shell.tsx         # Responsive shell: sidebar, top bar, mobile nav, notifications
│   │   ├── brand-mark.tsx        # KaamSetu logo/brand component
│   │   └── workspace-layouts.tsx # Role-to-shell mapping
│   │
│   ├── shared/                   # Reusable building blocks
│   │   ├── metric-card.tsx       # Dashboard metric cards
│   │   ├── section-header.tsx    # Section title + action slots
│   │   └── status-badge.tsx      # Color-coded status badges
│   │
│   ├── auth/
│   │   └── demo-role-switcher.tsx # Quick-access demo role buttons (client/freelancer/admin)
│   │
│   ├── onboarding/
│   │   ├── onboarding-shell.tsx  # Multi-step onboarding container
│   │   ├── client-onboarding.tsx # Client business profile wizard
│   │   ├── freelancer-onboarding.tsx # Freelancer skill profile wizard
│   │   ├── kyc-form.tsx          # KYC document submission form
│   │   └── file-dropzone.tsx     # Drag-and-drop file upload (metadata-only)
│   │
│   ├── client/
│   │   ├── explore-view.tsx      # Browse freelancers, save/unsave, inquiry chat
│   │   ├── freelancer-card.tsx   # Freelancer profile card (used in explore & matches)
│   │   ├── request-form.tsx      # Create new work request form
│   │   ├── requests-view.tsx     # View/manage requests, matches, job creation
│   │   └── completion-review.tsx # Job completion + review submission
│   │
│   ├── freelancer/
│   │   ├── dashboard-view.tsx    # Freelancer dashboard with metrics & active jobs
│   │   ├── jobs-view.tsx         # Job lifecycle (accept, progress, submit, dispute)
│   │   └── profile-view.tsx      # Edit freelancer profile & portfolio links
│   │
│   ├── admin/
│   │   ├── admin-dashboard-view.tsx # Admin overview metrics
│   │   ├── users-view.tsx        # User table, KYC review/approve/reject, status toggle
│   │   ├── admin-requests-view.tsx  # Request moderation & category management
│   │   ├── admin-matches-view.tsx   # Match management & manual matching
│   │   ├── reports-view.tsx      # Dispute/report management
│   │   └── settings-view.tsx     # App settings, categories, reset demo data
│   │
│   ├── chat/
│   │   └── chat-view.tsx         # Conversation list + message thread (inquiry/job)
│   │
│   └── profile/
│       └── account-view.tsx      # Client account settings & profile display
│
├── hooks/
│   └── use-marketplace-state.ts  # Central state hook (243 lines, 25+ actions)
│
├── lib/
│   ├── types.ts                  # TypeScript type definitions (199 lines, 20+ types)
│   ├── mock-data.ts              # Seeded fictional data (6 users, 5 KYC, 4 freelancers, etc.)
│   ├── storage.ts                # localStorage read/write/reset utilities
│   ├── validation.ts             # Zod schemas (registration, OTP, profiles, requests, reviews)
│   ├── formatters.ts             # INR currency, Indian phone, date, relative time, status labels
│   └── utils.ts                  # Tailwind className merge utility (cn)
│
├── schema/
│   └── marketplace.sql           # Future Supabase schema (profiles, KYC, requests, matches, jobs)
│
├── public/                       # Static assets
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── .env.example                  # Future environment variable template
├── .gitignore
├── components.json               # shadcn/ui configuration (radix-nova style, Lucide icons)
├── eslint.config.mjs             # ESLint flat config (next/core-web-vitals + next/typescript)
├── next.config.ts                # Next.js config (Unsplash + Pexels remote images)
├── postcss.config.mjs            # PostCSS with @tailwindcss/postcss
├── tsconfig.json                 # TypeScript config (ES2017, bundler resolution, @/* paths)
├── package.json                  # Dependencies & scripts
└── package-lock.json
```

---

## Architecture

### App Router & Routing

The app uses the **Next.js 15 App Router** with the following routing strategy:

| Route | Purpose |
|-------|---------|
| `/` | Public landing page (Server Component) |
| `/auth` | Registration, login, OTP verification (Client Component with Suspense) |
| `/onboarding` | Role-aware onboarding wizard |
| `/client` | Client workspace (redirects to `/client/explore`) |
| `/client/[section]` | Dynamic sections: `explore`, `requests`, `chats`, `account` |
| `/freelancer` | Freelancer workspace (redirects to `/freelancer/dashboard`) |
| `/freelancer/[section]` | Dynamic sections: `dashboard`, `jobs`, `chats`, `profile`, `earnings` |
| `/admin` | Admin console (redirects to `/admin/dashboard`) |
| `/admin/[section]` | Dynamic sections: `dashboard`, `users`, `requests`, `matches`, `reports`, `settings` |

Each role workspace has its own `layout.tsx` that wraps children in the `WorkspaceLayout → AppShell` responsive shell.

### State Management

All application state flows through a single custom hook:

```
useMarketplaceState()
├── state: MarketplaceState        # Full marketplace data (users, jobs, chats, etc.)
├── session: Session | null        # Current logged-in user identity & role
├── currentUser: User | null       # Derived from session.userId
├── isHydrated: boolean            # True after localStorage data is loaded
│
├── Session actions
│   ├── setSession()               # Log in as a role
│   ├── signOut()                   # Clear session
│   └── reset()                    # Reset all data to seed state
│
├── Freelancer actions
│   ├── toggleSavedFreelancer()    # Bookmark/unbookmark
│   └── updateFreelancerProfile()  # Edit profile fields
│
├── Chat actions
│   ├── addConversation()          # Create inquiry chat + notification
│   └── sendMessage()              # Append message + notification
│
├── Request actions
│   ├── createRequest()            # Post new work request
│   └── toggleRequestSuggestions() # Pause/resume matching
│
├── Match actions
│   ├── expressInterest()          # Freelancer shows interest
│   ├── selectMatch()              # Client selects a match
│   ├── rejectMatch()              # Client rejects a match
│   └── acceptMatch()              # Creates job, chat & notification
│
├── Job actions
│   ├── updateJobStatus()          # in_progress → submitted → disputed → completed
│   └── addReview()                # Post-completion review
│
├── Admin actions
│   ├── updateKyc()                # Approve/reject KYC records
│   ├── updateClientProfile()      # Edit client profiles
│   ├── updateUserStatus()         # Activate/block users
│   ├── addAdminMatch()            # Manual match creation
│   ├── updateReport()             # Manage dispute status
│   └── updateSettings()           # Modify app settings
│
└── Notification actions
    └── markNotificationRead()     # Mark individual notification as read
```

State hydrates from `localStorage` on mount and auto-saves on every change.

### Design System & Tokens

The design system is defined in `app/globals.css` using CSS custom properties and Tailwind v4's `@theme` directive:

**Typography**
- **Display**: Manrope (700–800 weight, tight tracking) — headings & brand text
- **Body**: Source Sans 3 (400–700 weight) — paragraphs, labels, UI text
- **Mono**: SFMono-Regular / Consolas — code & OTP display

**Custom Utilities**
- `text-display` — Manrope bold with letter-spacing
- `text-eyebrow` — Manrope 800, 0.7rem, uppercase, wide tracking
- `surface-grid` — Subtle grid background pattern
- `focus-ring` — Consistent focus indicator

**Color Palette** (Light / Dark modes)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--primary` | `#2d68c4` | `#7ca9ec` | Primary actions, links, active states |
| `--primary-strong` | `#1e4482` | `#a8c8f5` | Hover emphasis |
| `--secondary` | `#eef3fb` | `#293952` | Active nav backgrounds, tags |
| `--accent` | `#f6e3d0` | `#523b29` | Warm accents, freelancer cards |
| `--accent-strong` | `#e5aa70` | `#e5aa70` | Notification dots, badges |
| `--success` | `#17845b` | — | Verified badges, positive status |
| `--warning` | `#b76e00` | — | Warning notifications |
| `--destructive` | `#c2414b` | — | Errors, reject actions |
| `--muted-foreground` | `#667085` | `#b7c1d1` | Secondary text, descriptions |
| `--background` | `#f7f7f5` | `#152033` | Page background |
| `--card` | `#ffffff` | `#1d2a3d` | Card surfaces |

**Accessibility**
- `prefers-reduced-motion` media query disables all animations
- `-webkit-tap-highlight-color: transparent` on interactive elements
- `::selection` styled for readability

### Validation

All forms use **Zod** schemas (defined in `lib/validation.ts`) resolved through `@hookform/resolvers`:

| Schema | Fields |
|--------|--------|
| `registrationSchema` | name, email, Indian phone regex, password (≥8 chars), role |
| `otpSchema` | 6-digit numeric code |
| `clientProfileSchema` | businessType, businessName, productOrService, website URL |
| `freelancerProfileSchema` | name, location, bio (≥30 chars), portfolioLinks, pastWorkLinks |
| `kycSchema` | legalName, address (≥10 chars), documentType, documentNumber |
| `workRequestSchema` | title, description (≥30 chars), budget (positive int), deadline, category |
| `messageSchema` | body (1–1000 chars) |
| `reviewSchema` | rating (1–5), body (≥10 chars) |

---

## User Flows

### Public & Onboarding

1. **Landing page** (`/`) — Hero section with Pexels artisan photo, trust signals, "For clients" / "For freelancers" cards, demo role switcher
2. **Auth** (`/auth`) — Toggle login/register, role selection (radio), form with Zod validation, mock phone OTP (`246810`)
3. **Onboarding** (`/onboarding`) — Multi-step wizard:
   - **Client**: Business type → business details → KYC form → file upload → complete
   - **Freelancer**: Profile details → portfolio links → KYC form → test submission upload → complete
4. **Demo switcher** — Available on landing and auth pages; instant access to client/freelancer/admin workspaces

### Client Workspace

| Section | Route | Features |
|---------|-------|----------|
| **Explore** | `/client` or `/client/explore` | Browse freelancer cards, filter by skill, save/unsave, start inquiry chat, view portfolio |
| **Requests** | `/client/requests` | Create work requests, view matches per request, select/reject matches, accept → create job, toggle suggestions |
| **Chats** | `/client/chats` | Conversation list (inquiry + job), message thread, send messages |
| **Account** | `/client/account` | View profile, business info, KYC status, sign out |

### Freelancer Workspace

| Section | Route | Features |
|---------|-------|----------|
| **Dashboard** | `/freelancer` or `/freelancer/dashboard` | Active jobs count, completed projects, average rating, pending matches |
| **Jobs** | `/freelancer/jobs` | Job lifecycle: accepted → in_progress → submitted → completed/disputed |
| **Chats** | `/freelancer/chats` | Shared chat component, inquiry + job conversations |
| **Profile** | `/freelancer/profile` | Edit bio, skill, location, links, availability toggle, portfolio preview |
| **Earnings** | `/freelancer/earnings` | Disabled placeholder ("Coming soon") |

### Admin Console

| Section | Route | Features |
|---------|-------|----------|
| **Dashboard** | `/admin` or `/admin/dashboard` | Total users, active requests, pending KYC, open reports |
| **Users** | `/admin/users` | User table, KYC review with approve/reject, block/activate users |
| **Requests** | `/admin/requests` | View all requests, status filters, category management |
| **Matches** | `/admin/matches` | View all matches, manual match creation, status management |
| **Reports** | `/admin/reports` | Dispute list, status transitions (open → investigating → resolved) |
| **Settings** | `/admin/settings` | Edit categories, demo notice text, **reset demo data** button |

### Marketplace Interactions

```
Client creates request
    ↓
System generates matches (seeded)
    ↓
Client reviews matches → select / reject
    ↓
Match accepted → Job created + Chat channel opened
    ↓
Freelancer: accepted → in_progress → submitted (with note)
    ↓
Client: review submission → complete (with review) / dispute
    ↓
Notifications dispatched at each transition
```

---

## Component Inventory

### UI Primitives (shadcn/ui — 24 components)

All in `components/ui/`, generated via `shadcn` CLI with `radix-nova` style:

`alert` · `avatar` · `badge` · `button` · `card` · `checkbox` · `dialog` · `dropdown-menu` · `input` · `input-otp` · `label` · `progress` · `radio-group` · `scroll-area` · `select` · `separator` · `sheet` · `sonner` · `spinner` · `switch` · `table` · `tabs` · `textarea` · `tooltip`

### Layout Components (3)

| Component | File | Purpose |
|-----------|------|---------|
| `AppShell` | `components/layout/app-shell.tsx` | Full responsive layout: fixed sidebar (desktop), sticky header, mobile bottom nav, notification dropdown, profile menu |
| `BrandMark` | `components/layout/brand-mark.tsx` | Logo with animated hover, compact mode |
| `WorkspaceLayout` | `components/layout/workspace-layouts.tsx` | Role → AppShell wrapper |

### Shared Components (3)

| Component | File | Purpose |
|-----------|------|---------|
| `MetricCard` | `components/shared/metric-card.tsx` | Dashboard KPI cards with icon, label, value |
| `SectionHeader` | `components/shared/section-header.tsx` | Section title with optional action slot |
| `StatusBadge` | `components/shared/status-badge.tsx` | Color-coded status indicators |

### Feature Components (16)

| Domain | Component | Key Capabilities |
|--------|-----------|------------------|
| Auth | `DemoRoleSwitcher` | One-click demo access for all three roles |
| Onboarding | `OnboardingShell` | Multi-step wizard with progress indicator |
| Onboarding | `ClientOnboarding` | Business type selection, details form |
| Onboarding | `FreelancerOnboarding` | Skill profile, portfolio/past work links |
| Onboarding | `KycForm` | Document type, number, legal name, address |
| Onboarding | `FileDropzone` | Drag-and-drop upload with file type/size preview |
| Client | `ExploreView` | Freelancer grid with save, chat, portfolio cards |
| Client | `FreelancerCard` | Individual freelancer presentation |
| Client | `RequestForm` | Validated work request creation |
| Client | `RequestsView` | Request list, match management, job creation |
| Client | `CompletionReview` | Job completion with star rating + review text |
| Freelancer | `DashboardView` | Metrics, active jobs summary |
| Freelancer | `JobsView` | Full job lifecycle management |
| Freelancer | `ProfileView` | Profile editing with portfolio links |
| Admin | `AdminDashboardView`, `UsersView`, `AdminRequestsView`, `AdminMatchesView`, `ReportsView`, `SettingsView` | Full admin CRUD |
| Chat | `ChatView` | Conversation list + threaded messages |
| Profile | `AccountView` | Client account display & management |

---

## Data Layer

### Type System

Defined in `lib/types.ts` — 20+ TypeScript interfaces and union types:

**Enums (string unions)**
- `Role`: `client` | `freelancer` | `admin`
- `OnboardingStatus`: `not_started` | `in_progress` | `submitted` | `approved`
- `KycStatus`: `not_started` | `draft` | `submitted` | `approved` | `rejected`
- `JobStatus`: `posted` | `interested` | `matched` | `accepted` | `in_progress` | `submitted` | `disputed` | `completed`
- `MatchStatus`: `suggested` | `interested` | `selected` | `accepted` | `rejected`
- `RequestStatus`: `open` | `paused` | `closed`
- `ReportStatus`: `open` | `investigating` | `resolved`
- `UserStatus`: `active` | `inactive` | `blocked`
- `ConversationKind`: `inquiry` | `job`
- `AssetKind`: `kyc-proof` | `test-video` | `sample-work`

**Core interfaces**: `Session`, `User`, `UploadedAsset`, `KycRecord`, `ClientProfile`, `FreelancerProfile`, `WorkRequest`, `Match`, `Job`, `Message`, `Conversation`, `Review`, `Notification`, `Report`, `MarketplaceSettings`, `MarketplaceState`

### Mock Data & Seeding

`lib/mock-data.ts` provides realistic fictional data:

| Entity | Count | Details |
|--------|-------|---------|
| Users | 6 | 1 client (Aanya), 4 freelancers (Arjun, Meera, Kabir, Sana), 1 admin |
| KYC Records | 5 | Approved, submitted, rejected statuses; Aadhaar/PAN/DL/Passport |
| Client Profiles | 1 | Business type "Mango & Metric" |
| Freelancer Profiles | 4 | Brand identity, photography, copywriting, social strategy |
| Work Requests | 3 | Open, open, paused; ₹8.5K–₹28K budgets |
| Matches | 4 | Selected, suggested, interested, rejected |
| Jobs | 2 | Accepted, submitted (with submission note) |
| Conversations | 2 | Job chat, inquiry chat |
| Reviews | 2 | 5-star reviews for past work |
| Notifications | 4 | Across client, freelancer, admin |
| Reports | 2 | One open, one investigating |

Portfolio images use Unsplash and Pexels URLs (configured in `next.config.ts` remote patterns).

### localStorage Persistence

`lib/storage.ts` manages two `localStorage` keys:

| Key | Purpose |
|-----|---------|
| `kaamsetu-marketplace-state-v1` | Full `MarketplaceState` JSON |
| `kaamsetu-session-v1` | Current `Session` JSON |

Functions: `loadMarketplaceState()`, `saveMarketplaceState()`, `loadSession()`, `saveSession()`, `resetMarketplaceStorage()`

### Marketplace State Hook

`hooks/use-marketplace-state.ts` (243 lines) provides:

- **Hydration**: Loads from localStorage on mount, sets `isHydrated` flag
- **Auto-save**: Saves state to localStorage on every change via `useEffect`
- **25+ action functions**: Each uses `useCallback` for referential stability
- **Derived data**: `currentUser` computed via `useMemo`
- **ID generation**: `makeId(prefix)` creates collision-resistant IDs
- **Notifications**: Most actions automatically create corresponding notifications

---

## Configuration Files

| File | Purpose |
|------|---------|
| `next.config.ts` | Remote image patterns (Unsplash, Pexels) |
| `tsconfig.json` | ES2017 target, bundler resolution, `@/*` path alias, strict mode |
| `eslint.config.mjs` | Flat config extending `next/core-web-vitals` + `next/typescript` |
| `postcss.config.mjs` | `@tailwindcss/postcss` plugin |
| `components.json` | shadcn/ui settings: `radix-nova` style, Lucide icons, CSS variables, `@/` aliases |
| `.env.example` | Future Supabase variable template (unused in v1) |
| `.gitignore` | Standard Next.js ignores + env files + build artifacts |

---

## Scripts

```bash
npm run dev         # Start dev server with Turbopack
npm run build       # Production build with Turbopack
npm run start       # Start production server
npm run lint        # Run ESLint
npm run typecheck   # Run TypeScript compiler (no emit)
```

---

## Demo Access

### Quick Demo Roles

Use the **"Try demo"** controls on the landing page (`/`) or auth page (`/auth`) to instantly enter any workspace:

| Button | Logs in as | Workspace |
|--------|-----------|-----------|
| **Client** | Aanya Mehta (`user-client-1`) | `/client` |
| **Freelancer** | Arjun Rao (`user-freelancer-1`) | `/freelancer` |
| **Admin** | KaamSetu Admin (`user-admin-1`) | `/admin` |

### OTP Code

When going through the registration/login flow, use the development OTP code displayed in the UI:

```
246810
```

### Reset Demo Data

Navigate to **Admin → Settings** and click **"Reset demo data"** to restore all data to the original seeded state. This clears both `localStorage` keys and re-initializes from `mock-data.ts`.

---

## Future Integration Seams

The codebase is designed with clear boundaries for upgrading from localStorage to a production backend:

| Seam | File(s) | Migration Path |
|------|---------|----------------|
| **Database schema** | `schema/marketplace.sql` | Contains Supabase table definitions with RLS placeholders for `profiles`, `kyc_records`, `work_requests`, `matches`, `jobs` |
| **Environment config** | `.env.example` | Supabase URL, anon key, service role key, phone provider |
| **Storage adapter** | `lib/storage.ts` | Replace `localStorage` read/write with Supabase client calls |
| **State hook** | `hooks/use-marketplace-state.ts` | Replace local state mutations with Supabase RPC / realtime subscriptions |
| **Authentication** | Auth page / session management | Replace mock OTP with Supabase Auth phone provider |
| **File uploads** | `components/onboarding/file-dropzone.tsx` | Currently metadata-only; connect to Supabase Storage buckets |
| **Realtime chat** | `components/chat/chat-view.tsx` | Replace state-based messages with Supabase Realtime channels |
| **Notifications** | State-based notifications | Migrate to Supabase Realtime + email/push services |
| **Payments** | Earnings placeholder (disabled) | Integrate payment gateway (Razorpay, Stripe India) |

---

## Important Disclaimers

> ⚠️ **Fictional Data Only**  
> All users, profiles, KYC documents, work requests, and conversations are entirely fictional. Do **not** enter real identity information, real documents, or real financial data.

> ⚠️ **No Real Authentication**  
> The OTP verification is a development-only mock. No real SMS is sent. The code `246810` is hard-coded and visible in the UI.

> ⚠️ **Browser-Local Persistence**  
> All state is stored in `localStorage`. Clearing browser data will reset everything. There is no server, no database, and no network requests for data.

> ⚠️ **No File Uploads**  
> The file dropzone captures metadata only (file name, type, size). No actual files are uploaded or stored anywhere.

---

## License

This is a private prototype. All rights reserved.
