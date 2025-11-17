import { Card } from '@/components/ui/card';
import { Trophy, Target, Zap, TrendingUp } from 'lucide-react';

interface StatsPanelProps {
  wpm: number;
  accuracy: number;
  timeElapsed: string;
  errors: number;
  targetWpm: number;
  bestWpm: number;
}

export const StatsPanel = ({ 
  wpm, 
  accuracy, 
  timeElapsed, 
  errors, 
  targetWpm, 
  bestWpm 
}: StatsPanelProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Current WPM</p>
            <p className="text-2xl font-bold">{wpm}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-success/10 rounded-lg">
            <Target className="w-5 h-5 text-success" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Accuracy</p>
            <p className="text-2xl font-bold">{accuracy}%</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Trophy className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Best WPM</p>
            <p className="text-2xl font-bold">{bestWpm}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Time</p>
            <p className="text-2xl font-bold">{timeElapsed}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
