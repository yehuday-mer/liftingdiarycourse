'use server';

import { z } from 'zod';
import { updateWorkout } from '@/data/workouts';

const updateWorkoutSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  startedAt: z.coerce.date(),
});

export async function updateWorkoutAction(params: { id: number; name: string; startedAt: string }) {
  const parsed = updateWorkoutSchema.safeParse(params);
  if (!parsed.success) throw new Error('Invalid input');

  return updateWorkout(parsed.data.id, parsed.data.name, parsed.data.startedAt);
}
