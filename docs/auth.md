# Auth Coding Standards

## Authentication Provider

**This app uses Clerk exclusively for authentication.** Do NOT implement custom auth, use NextAuth, or any other auth library.

## Setup

- **`src/middleware.ts`** — `clerkMiddleware()` runs on all routes. Do not modify the matcher unless absolutely necessary.
- **`src/app/layout.tsx`** — `<ClerkProvider>` wraps the entire app at the root layout level.

## Imports

Client components and shared UI components import from `@clerk/nextjs`:

```ts
import { ClerkProvider, SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
```

Server components and Route Handlers import from `@clerk/nextjs/server`:

```ts
import { auth, currentUser } from '@clerk/nextjs/server';
```

**Never** import server utilities (`auth`, `currentUser`) in client components.

## Getting the Current User

### In Server Components

Use `auth()` with `async/await`:

```ts
import { auth } from '@clerk/nextjs/server';

export default async function Page() {
  const { userId } = await auth();

  if (!userId) {
    // handle unauthenticated state
  }

  // use userId
}
```

### In Client Components

Use the `useAuth` or `useUser` hooks:

```ts
'use client';
import { useAuth, useUser } from '@clerk/nextjs';

export function MyComponent() {
  const { userId, isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
}
```

## Protecting Routes

### Middleware (global protection)

To protect routes globally, use `clerkMiddleware` with `auth().protect()`:

```ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});
```

### In Server Components (per-page protection)

```ts
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function Page() {
  const { userId } = await auth();
  if (!userId) redirect('/');
}
```

## UI Components

Use Clerk's built-in UI components for all auth-related UI. Do NOT build custom sign-in/sign-up forms.

| Component | Usage |
|---|---|
| `<SignInButton mode="modal">` | Trigger sign-in modal |
| `<SignUpButton mode="modal">` | Trigger sign-up modal |
| `<UserButton />` | Avatar + account menu for signed-in users |
| `<SignedIn>` | Render children only when signed in |
| `<SignedOut>` | Render children only when signed out |

Always use `mode="modal"` for `SignInButton` and `SignUpButton` — do not navigate to a separate auth page.

## Environment Variables

Clerk keys are stored in `.env.local` (not committed to git):

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...
```

Never hardcode these values or commit `.env.local`.
