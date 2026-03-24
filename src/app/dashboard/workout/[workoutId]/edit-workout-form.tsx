'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { updateWorkoutAction } from './actions';

type Props = {
  workout: {
    id: number;
    name: string;
    startedAt: Date;
  };
};

export function EditWorkoutForm({ workout }: Props) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const defaultDatetime = new Date(
    workout.startedAt.getTime() - workout.startedAt.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const startedAt = (form.elements.namedItem('startedAt') as HTMLInputElement).value;

    startTransition(async () => {
      await updateWorkoutAction({ id: workout.id, name, startedAt });
      router.push('/dashboard');
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Workout name</Label>
        <Input id="name" name="name" defaultValue={workout.name} required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="startedAt">Date &amp; time</Label>
        <Input
          id="startedAt"
          name="startedAt"
          type="datetime-local"
          defaultValue={defaultDatetime}
          required
        />
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Saving…' : 'Save changes'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
