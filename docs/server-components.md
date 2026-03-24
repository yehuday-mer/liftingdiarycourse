# Server Component Coding Standards

## 🚨 CRITICAL: Always `await` Params and SearchParams

**In this Next.js project, `params` and `searchParams` are Promises and MUST be awaited before accessing their properties.**

- ❌ Do NOT destructure or access `params`/`searchParams` synchronously
- ✅ ALWAYS `await` them first

### ✅ Correct

```tsx
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
}
```

```tsx
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { date } = await searchParams;
}
```

### ❌ Wrong — params not awaited

```tsx
// Will throw at runtime — params is a Promise, not a plain object
export default async function Page({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params; // never do this
}
```

## Server Components are `async` by Default

All Server Component page and layout functions must be declared `async`. This is required to use `await` for params, data fetching, and auth calls.

```tsx
// ✅ Correct
export default async function Page() { ... }

// ❌ Wrong
export default function Page() { ... }
```

## No Client-Side APIs

Server Components run only on the server. Never use:

- `useState`, `useEffect`, or any React hook
- Browser APIs (`window`, `document`, `localStorage`)
- Event handlers directly on the component

If any of these are needed, extract them into a separate Client Component with the `'use client'` directive.
