import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DaySelectorProps {
  currentDay: number;
  completedDays: Set<number>;
  onDayChange: (day: number) => void;
}

export const DaySelector = ({ currentDay, completedDays, onDayChange }: DaySelectorProps) => {
  const canGoPrevious = currentDay > 1;
  const canGoNext = currentDay < 30;

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => onDayChange(currentDay - 1)}
          disabled={!canGoPrevious}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        <div className="flex items-center gap-2">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Day</p>
            <p className="text-3xl font-bold text-primary">{currentDay}</p>
            <p className="text-xs text-muted-foreground">of 30</p>
          </div>
          
          {completedDays.has(currentDay) && (
            <CheckCircle2 className="w-5 h-5 text-success ml-2" />
          )}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={() => onDayChange(currentDay + 1)}
          disabled={!canGoNext}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="mt-4 grid grid-cols-10 gap-1">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
          <button
            key={day}
            onClick={() => onDayChange(day)}
            className={cn(
              "aspect-square rounded text-xs font-medium transition-all hover:scale-110",
              currentDay === day
                ? "bg-primary text-primary-foreground"
                : completedDays.has(day)
                ? "bg-success/20 text-success"
                : "bg-muted text-muted-foreground hover:bg-muted/70"
            )}
          >
            {day}
          </button>
        ))}
      </div>
    </Card>
  );
};
