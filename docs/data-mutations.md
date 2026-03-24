# Data Mutation Standards

## 🚨 CRITICAL: Server Actions Only

**ALL data mutations MUST be done via Next.js Server Actions.**

- ❌ Do NOT mutate data via Route Handlers (API routes)
- ❌ Do NOT mutate data directly inside components
- ✅ ALWAYS use Server Actions for any insert, update, or delete operation

## 🚨 CRITICAL: Colocated `actions.ts` Files

**Server Actions MUST be defined in a file named `actions.ts` colocated with the route that uses them.**

- ❌ Do NOT define Server Actions in page or component files
- ❌ Do NOT create a single global actions file
- ✅ Place `actions.ts` alongside the `page.tsx` that triggers the mutation

### Example structure

```
src/app/
  dashboard/
    page.tsx
    actions.ts    ← Server Actions for the dashboard route
  workouts/
    [id]/
      page.tsx
      actions.ts  ← Server Actions for the workout detail route
```

## 🚨 CRITICAL: Helper Functions via Drizzle ORM

**ALL database mutation logic MUST go through helper functions in the `/src/data` directory.**

- ❌ Do NOT write Drizzle insert/update/delete calls inline inside Server Actions
- ✅ Server Actions call helper functions in `/src/data`
- ✅ `/src/data` helper functions contain all Drizzle ORM calls

This keeps mutation logic testable, reusable, and consistent with the data-fetching layer.

### Example structure

```
src/
  data/
    workouts.ts     ← query AND mutation helpers for workouts
  app/
    dashboard/
      actions.ts    ← Server Actions that call src/data helpers
```

### Example data helper

```ts
// src/data/workouts.ts
import { db } from '@/db';
import { workouts } from '@/db/schema';
import { auth } from '@clerk/nextjs/server';

export async function createWorkout(name: string, startedAt: Date) {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  const [workout] = await db
    .insert(workouts)
    .values({ userId, name, startedAt })
    .returning();

  return workout;
}
```

### Example Server Action consuming the helper

```ts
// src/app/dashboard/actions.ts
'use server';

import { z } from 'zod';
import { createWorkout } from '@/data/workouts';

const createWorkoutSchema = z.object({
  name: z.string().min(1),
  startedAt: z.coerce.date(),
});

export async function createWorkoutAction(params: { name: string; startedAt: Date }) {
  const parsed = createWorkoutSchema.safeParse(params);
  if (!parsed.success) throw new Error('Invalid input');

  return createWorkout(parsed.data.name, parsed.data.startedAt);
}
```

## 🚨 CRITICAL: Typed Params — No FormData

**Server Action parameters MUST be typed TypeScript types. Do NOT use `FormData`.**

- ❌ `async function myAction(formData: FormData)`
- ✅ `async function myAction(params: { name: string; count: number })`

Define a dedicated TypeScript type or interface for each action's parameters when they have more than one field.

## 🚨 CRITICAL: Zod Validation

**ALL Server Actions MUST validate their arguments with Zod before doing anything else.**

- ❌ Do NOT trust the caller — always validate even from internal UI
- ✅ Define a Zod schema for every action's params
- ✅ Use `safeParse` and throw (or return an error) on failure
- ✅ Pass only `parsed.data` (the validated, typed output) to data helpers — never the raw input

### Validation pattern

```ts
'use server';

import { z } from 'zod';

const schema = z.object({
  // define fields here
});

export async function myAction(params: z.infer<typeof schema>) {
  const parsed = schema.safeParse(params);
  if (!parsed.success) throw new Error('Invalid input');

  // use parsed.data from here on
}
```

## 🚨 CRITICAL: User Data Isolation

Every data helper called from a Server Action MUST:

1. Call `auth()` from `@clerk/nextjs/server` to retrieve `userId`
2. Throw (or return early) if `userId` is null — never proceed unauthenticated
3. Scope all writes to the authenticated user with `eq(table.userId, userId)`

This mirrors the same requirement in the data-fetching layer and is non-negotiable.

### ✅ Correct

```ts
const { userId } = await auth();
if (!userId) throw new Error('Unauthorized');

await db.insert(workouts).values({ userId, name, startedAt });
```

### ❌ Wrong — missing user scoping

```ts
// Inserts without tying the record to a user — never do this
await db.insert(workouts).values({ name, startedAt });
```

## 🚨 CRITICAL: No `redirect()` in Server Actions

**Never call `redirect()` inside a Server Action.** Redirects must be handled client-side after the Server Action resolves.

- ❌ Do NOT call `redirect()` from `next/navigation` inside a Server Action
- ✅ Return from the Server Action, then call `router.push()` or `router.replace()` in the client component

### ✅ Correct — redirect client-side

```ts
// actions.ts
'use server';

export async function createWorkoutAction(params: { name: string; startedAt: string }) {
  const parsed = schema.safeParse(params);
  if (!parsed.success) throw new Error('Invalid input');

  return createWorkout(parsed.data.name, parsed.data.startedAt);
}
```

```tsx
// component.tsx
'use client';

import { useRouter } from 'next/navigation';

const router = useRouter();

startTransition(async () => {
  await createWorkoutAction({ name, startedAt });
  router.push('/dashboard');
});
```

### ❌ Wrong — redirect inside Server Action

```ts
'use server';

import { redirect } from 'next/navigation';

export async function createWorkoutAction(params: { name: string; startedAt: string }) {
  // ...
  redirect('/dashboard'); // never do this
}
```
