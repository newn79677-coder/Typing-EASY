import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Settings, Moon, Sun } from 'lucide-react';
import { UserSettings } from '@/lib/typingUtils';

interface SettingsDialogProps {
  settings: UserSettings;
  onSettingsChange: (settings: UserSettings) => void;
}

export const SettingsDialog = ({ settings, onSettingsChange }: SettingsDialogProps) => {
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    onSettingsChange({ ...settings, theme: newTheme });
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleFontSizeChange = (size: 'small' | 'medium' | 'large') => {
    onSettingsChange({ ...settings, fontSize: size });
  };

  const handleTargetWpmChange = (value: number) => {
    onSettingsChange({ ...settings, targetWpm: value });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Settings className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Customize your typing practice experience
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label>Theme</Label>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {settings.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
              >
                {settings.theme === 'dark' ? (
                  <Moon className="w-4 h-4 mr-2" />
                ) : (
                  <Sun className="w-4 h-4 mr-2" />
                )}
                Toggle
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Font Size</Label>
            <div className="flex gap-2">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <Button
                  key={size}
                  variant={settings.fontSize === size ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleFontSizeChange(size)}
                  className="flex-1 capitalize"
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Target WPM Goal</Label>
            <div className="flex gap-2">
              {[30, 40, 50, 60].map((wpm) => (
                <Button
                  key={wpm}
                  variant={settings.targetWpm === wpm ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleTargetWpmChange(wpm)}
                  className="flex-1"
                >
                  {wpm}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="sound">Sound Effects</Label>
              <Switch
                id="sound"
                checked={settings.soundEnabled}
                onCheckedChange={(checked) =>
                  onSettingsChange({ ...settings, soundEnabled: checked })
                }
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
