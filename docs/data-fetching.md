# Data Fetching Standards

## 🚨 CRITICAL: Server Components Only

**ALL data fetching MUST be done exclusively via Server Components.**

- ❌ Do NOT fetch data in Client Components
- ❌ Do NOT fetch data via Route Handlers (API routes)
- ❌ Do NOT use `useEffect` + `fetch` or any client-side fetching pattern
- ✅ ONLY fetch data in `async` Server Components by calling helper functions from `/data`

## 🚨 CRITICAL: Helper Functions via Drizzle ORM

**ALL database queries MUST go through helper functions located in the `/src/data` directory.**

- ❌ Do NOT write database queries inline inside components or pages
- ❌ Do NOT use raw SQL
- ✅ ALWAYS use Drizzle ORM to query the database
- ✅ ALWAYS place query logic in a dedicated helper function inside `/src/data`

### Example structure

```
src/
  data/
    workouts.ts     ← helper functions for workout queries
    exercises.ts    ← helper functions for exercise queries
```

### Example helper function

```ts
// src/data/workouts.ts
import { db } from '@/db';
import { workouts } from '@/db/schema';
import { eq, and, gte, lt } from 'drizzle-orm';
import { auth } from '@clerk/nextjs/server';

export async function getWorkoutsForDate(date: Date) {
  const { userId } = await auth();
  if (!userId) return [];

  const dayStart = new Date(date);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(date);
  dayEnd.setHours(23, 59, 59, 999);

  return db
    .select()
    .from(workouts)
    .where(
      and(
        eq(workouts.userId, userId),
        gte(workouts.startedAt, dayStart),
        lt(workouts.startedAt, dayEnd)
      )
    );
}
```

### Example Server Component consuming the helper

```tsx
// src/app/dashboard/page.tsx
import { getWorkoutsForDate } from '@/data/workouts';

export default async function DashboardPage() {
  const workouts = await getWorkoutsForDate(new Date());
  // render...
}
```

## 🚨 CRITICAL: User Data Isolation

**A logged-in user MUST only ever be able to access their own data.**

Every single helper function in `/src/data` MUST:

1. Call `auth()` from `@clerk/nextjs/server` to retrieve the `userId`
2. Return empty data (or throw) if `userId` is null — never proceed unauthenticated
3. **Always** filter all database queries with `eq(table.userId, userId)`

This is non-negotiable. Omitting the `userId` filter is a critical security vulnerability.

### ✅ Correct

```ts
const { userId } = await auth();
if (!userId) return [];

return db.select().from(workouts).where(eq(workouts.userId, userId));
```

### ❌ Wrong — missing user filter

```ts
// This returns ALL users' data — never do this
return db.select().from(workouts);
```
