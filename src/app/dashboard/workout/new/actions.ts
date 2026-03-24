'use server';

import { z } from 'zod';
import { createWorkout } from '@/data/workouts';

const createWorkoutSchema = z.object({
  name: z.string().min(1),
  startedAt: z.coerce.date(),
});

export async function createWorkoutAction(params: { name: string; startedAt: string }) {
  const parsed = createWorkoutSchema.safeParse(params);
  if (!parsed.success) throw new Error('Invalid input');

  return createWorkout(parsed.data.name, parsed.data.startedAt);
}
