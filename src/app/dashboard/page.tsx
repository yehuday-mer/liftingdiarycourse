'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type SetData = { setNumber: number; reps: number; weight: string; weightUnit: string };
type ExerciseData = { name: string; sets: SetData[] };
type WorkoutData = { id: number; name: string; completedAt: Date | null; exercises: ExerciseData[] };

const MOCK_WORKOUTS: WorkoutData[] = [
  {
    id: 1,
    name: 'Morning Push',
    completedAt: new Date(),
    exercises: [
      {
        name: 'Bench Press',
        sets: [
          { setNumber: 1, reps: 8, weight: '80', weightUnit: 'kg' },
          { setNumber: 2, reps: 8, weight: '80', weightUnit: 'kg' },
          { setNumber: 3, reps: 6, weight: '85', weightUnit: 'kg' },
        ],
      },
      {
        name: 'Overhead Press',
        sets: [
          { setNumber: 1, reps: 10, weight: '50', weightUnit: 'kg' },
          { setNumber: 2, reps: 9, weight: '50', weightUnit: 'kg' },
        ],
      },
    ],
  },
];

export default function DashboardPage() {
  const [selected, setSelected] = useState<Date>(new Date());
  const [open, setOpen] = useState(false);

  const workouts = MOCK_WORKOUTS;

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="gap-2">
              <CalendarIcon className="h-4 w-4" />
              {format(selected, 'do MMM yyyy')}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={selected}
              onSelect={(day) => {
                if (day) {
                  setSelected(day);
                  setOpen(false);
                }
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      {workouts.length === 0 ? (
        <p className="text-sm text-muted-foreground">No workouts logged for this date.</p>
      ) : (
        <div className="space-y-4">
          {workouts.map((workout) => (
            <Card key={workout.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{workout.name}</CardTitle>
                  {!workout.completedAt ? (
                    <Badge variant="secondary">In progress</Badge>
                  ) : (
                    <Badge variant="outline">Completed</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {workout.exercises.map((exercise, i) => (
                  <div key={i}>
                    <p className="text-sm font-medium mb-2">{exercise.name}</p>
                    {exercise.sets.length > 0 ? (
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-xs text-muted-foreground border-b">
                            <th className="text-left pb-1 font-medium">Set</th>
                            <th className="text-left pb-1 font-medium">Reps</th>
                            <th className="text-left pb-1 font-medium">Weight</th>
                          </tr>
                        </thead>
                        <tbody>
                          {exercise.sets.map((set) => (
                            <tr key={set.setNumber} className="border-b border-muted">
                              <td className="py-1 text-muted-foreground">{set.setNumber}</td>
                              <td className="py-1">{set.reps}</td>
                              <td className="py-1">{set.weight} {set.weightUnit}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <p className="text-xs text-muted-foreground">No sets logged</p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
