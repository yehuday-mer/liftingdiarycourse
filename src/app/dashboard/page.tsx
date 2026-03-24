import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getWorkoutsForDate } from '@/data/workouts';
import { DashboardDatePicker } from './date-picker';

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { date: dateParam } = await searchParams;
  const selected = dateParam ? new Date(dateParam) : new Date();

  const workouts = await getWorkoutsForDate(selected);

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <DashboardDatePicker selected={selected} />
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
