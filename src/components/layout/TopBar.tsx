import { PanelRightOpen, Maximize, Moon, Sun } from 'lucide-react';
import { Button } from '../ui/button';
import { useAppStore } from '../../store/app-store';
import { useCallback } from 'react';

interface TopBarProps {
  onFitView: () => void;
}

export function TopBar({ onFitView }: TopBarProps) {
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const toggleMobilePanel = useAppStore((s) => s.toggleMobilePanel);
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  const handleFitViewClick = useCallback(() => {
    onFitView();
  }, [onFitView]);

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        {/* Brand */}
        <div className="top-bar-brand">
          <div className="brand-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="6" fill="url(#brand-grad)" />
              <path d="M7 7h4v4H7V7zm6 0h4v4h-4V7zm-6 6h4v4H7v-4zm6 3l2-3 2 3h-4z" fill="white" fillOpacity="0.9" />
              <defs>
                <linearGradient id="brand-grad" x1="0" y1="0" x2="24" y2="24">
                  <stop stopColor="#6366f1" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* App name */}
          {selectedAppId && (
            <div className="top-bar-app-name">
              <span className="app-name-icon">⊙</span>
              <span>{selectedAppId}</span>
              <span className="app-name-chevron">⌃</span>
              <span className="app-name-dots">···</span>
            </div>
          )}
        </div>
      </div>

      <div className="top-bar-right">
        <Button variant="ghost" size="icon" onClick={handleFitViewClick} title="Fit View (Ctrl+F)">
          <Maximize className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-panel-toggle"
          onClick={toggleMobilePanel}
          title="Toggle panel"
        >
          <PanelRightOpen className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
