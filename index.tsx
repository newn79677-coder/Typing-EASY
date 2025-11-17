import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TypingArea } from '@/components/TypingArea';
import { StatsPanel } from '@/components/StatsPanel';
import { DaySelector } from '@/components/DaySelector';
import { SettingsDialog } from '@/components/SettingsDialog';
import { Play, Pause, RotateCcw, Flame, Award } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import {
  calculateWPM,
  calculateAccuracy,
  formatTime,
  loadSettings,
  saveSettings,
  saveResult,
  getBestResult,
  loadStreak,
  updateStreak,
  getCompletedDays,
  UserSettings,
} from '@/lib/typingUtils';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [currentDay, setCurrentDay] = useState(1);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [errors, setErrors] = useState(0);
  const [settings, setSettings] = useState<UserSettings>(loadSettings());
  const [completedDays, setCompletedDays] = useState<Set<number>>(getCompletedDays());
  const [streak, setStreak] = useState(loadStreak());
  const [bestWpm, setBestWpm] = useState(0);
  
  const { toast } = useToast();

  const currentLesson = LESSONS[currentDay - 1];
  const currentLine = currentLesson.lines[currentLineIndex];

  useEffect(() => {
    const best = getBestResult(currentDay);
    setBestWpm(best?.wpm || 0);
  }, [currentDay]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    // Apply theme on mount
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeElapsed(0);
    setCorrectChars(0);
    setTotalChars(0);
    setErrors(0);
    setCurrentLineIndex(0);
  };

  const handleStatsUpdate = (stats: { correctChars: number; totalChars: number; errors: number }) => {
    setCorrectChars(stats.correctChars);
    setTotalChars(stats.totalChars);
    setErrors(stats.errors);
  };

  const handleLineComplete = () => {
    if (currentLineIndex < currentLesson.lines.length - 1) {
      setCurrentLineIndex((prev) => prev + 1);
    } else {
      // Lesson complete
      handleLessonComplete();
    }
  };

  const handleLessonComplete = () => {
    setIsActive(false);
    
    const wpm = calculateWPM(correctChars, timeElapsed);
    const accuracy = calculateAccuracy(correctChars, totalChars);

    const result = {
      day: currentDay,
      timestamp: Date.now(),
      wpm,
      accuracy,
      timeElapsed,
      errors,
    };

    saveResult(result);
    const newStreak = updateStreak(currentDay);
    setStreak(newStreak);
    setCompletedDays(getCompletedDays());

    if (wpm > bestWpm) {
      setBestWpm(wpm);
      toast({
        title: '🎉 New Personal Best!',
        description: `You achieved ${wpm} WPM with ${accuracy}% accuracy!`,
      });
    } else {
      toast({
        title: '✅ Lesson Complete!',
        description: `${wpm} WPM • ${accuracy}% accuracy • Day ${currentDay} completed`,
      });
    }
  };

  const handleDayChange = (day: number) => {
    if (day >= 1 && day <= 30) {
      setCurrentDay(day);
      handleReset();
    }
  };

  const handleSettingsChange = (newSettings: UserSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const wpm = calculateWPM(correctChars, timeElapsed || 1);
  const accuracy = calculateAccuracy(correctChars, totalChars);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">30-Day Typing Trainer</h1>
              <p className="text-sm text-muted-foreground">Master touch typing in one month</p>
            </div>
            
            <div className="flex items-center gap-4">
              <Card className="px-4 py-2">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-destructive" />
                  <div>
                    <p className="text-xs text-muted-foreground">Streak</p>
                    <p className="text-lg font-bold">{streak.currentStreak}</p>
                  </div>
                </div>
              </Card>
              
              <Card className="px-4 py-2">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Completed</p>
                    <p className="text-lg font-bold">{completedDays.size}/30</p>
                  </div>
                </div>
              </Card>

              <SettingsDialog settings={settings} onSettingsChange={handleSettingsChange} />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <DaySelector
          currentDay={currentDay}
          completedDays={completedDays}
          onDayChange={handleDayChange}
        />

        <Card className="p-6">
          <div className="space-y-2 mb-6">
            <h2 className="text-2xl font-bold">{currentLesson.title}</h2>
            <p className="text-muted-foreground">{currentLesson.description}</p>
            <p className="text-sm text-muted-foreground">
              Line {currentLineIndex + 1} of {currentLesson.lines.length}
            </p>
          </div>

          <TypingArea
            text={currentLine}
            isActive={isActive}
            onComplete={handleLineComplete}
            onStatsUpdate={handleStatsUpdate}
          />

          <div className="flex gap-2 mt-4">
            {!isActive ? (
              <Button onClick={handleStart} className="flex-1">
                <Play className="w-4 h-4 mr-2" />
                Start
              </Button>
            ) : (
              <Button onClick={handlePause} variant="secondary" className="flex-1">
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </Button>
            )}
            
            <Button onClick={handleReset} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </Card>

        <StatsPanel
          wpm={wpm}
          accuracy={accuracy}
          timeElapsed={formatTime(timeElapsed)}
          errors={errors}
          targetWpm={settings.targetWpm}
          bestWpm={bestWpm}
        />
      </main>
    </div>
  );
};

export default Index ;