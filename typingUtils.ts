export interface TypingStats {
  wpm: number;
  accuracy: number;
  errors: number;
  correctChars: number;
  totalChars: number;
  timeElapsed: number;
}

export interface TypingResult {
  day: number;
  timestamp: number;
  wpm: number;
  accuracy: number;
  timeElapsed: number;
  errors: number;
}

export interface UserSettings {
  targetWpm: number;
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  soundEnabled: boolean;
}

export interface StreakData {
  lastCompletedDate: string | null;
  currentStreak: number;
  longestStreak: number;
}

export const calculateWPM = (correctChars: number, timeInSeconds: number): number => {
  if (timeInSeconds === 0) return 0;
  const minutes = timeInSeconds / 60;
  const words = correctChars / 5; // Standard: 5 characters = 1 word
  return Math.round(words / minutes);
};

export const calculateAccuracy = (correctChars: number, totalChars: number): number => {
  if (totalChars === 0) return 100;
  return Math.round((correctChars / totalChars) * 100);
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const loadSettings = (): UserSettings => {
  const stored = localStorage.getItem('typingSettings');
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    targetWpm: 40,
    theme: 'dark',
    fontSize: 'medium',
    soundEnabled: false
  };
};

export const saveSettings = (settings: UserSettings): void => {
  localStorage.setItem('typingSettings', JSON.stringify(settings));
};

export const loadResults = (day: number): TypingResult[] => {
  const stored = localStorage.getItem(`typingResults_${day}`);
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
};

export const saveResult = (result: TypingResult): void => {
  const results = loadResults(result.day);
  results.push(result);
  localStorage.setItem(`typingResults_${result.day}`, JSON.stringify(results));
};

export const getBestResult = (day: number): TypingResult | null => {
  const results = loadResults(day);
  if (results.length === 0) return null;
  return results.reduce((best, current) => 
    current.wpm > best.wpm ? current : best
  );
};

export const loadStreak = (): StreakData => {
  const stored = localStorage.getItem('typingStreak');
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    lastCompletedDate: null,
    currentStreak: 0,
    longestStreak: 0
  };
};

export const updateStreak = (day: number): StreakData => {
  const today = new Date().toISOString().split('T')[0];
  const streak = loadStreak();
  
  // Check if this day was already completed today
  const results = loadResults(day);
  const todayResults = results.filter(r => 
    new Date(r.timestamp).toISOString().split('T')[0] === today
  );
  
  if (todayResults.length === 1) { // First completion today
    if (streak.lastCompletedDate === today) {
      // Already counted for today
      return streak;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (streak.lastCompletedDate === yesterdayStr || streak.lastCompletedDate === null) {
      // Continue streak
      streak.currentStreak += 1;
    } else {
      // Streak broken, restart
      streak.currentStreak = 1;
    }
    
    streak.lastCompletedDate = today;
    streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
    
    localStorage.setItem('typingStreak', JSON.stringify(streak));
  }
  
  return streak;
};

export const getCompletedDays = (): Set<number> => {
  const completed = new Set<number>();
  for (let day = 1; day <= 30; day++) {
    const results = loadResults(day);
    if (results.length > 0) {
      completed.add(day);
    }
  }
  return completed;
};