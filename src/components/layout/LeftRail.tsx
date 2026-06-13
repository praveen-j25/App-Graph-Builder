import { GitBranch, Package, Code2, Settings, LayoutGrid, Users } from 'lucide-react';
import { Button } from '../ui/button';

const navItems = [
  { icon: GitBranch, label: 'Git' },
  { icon: Package, label: 'Packages' },
  { icon: Code2, label: 'Code' },
  { icon: LayoutGrid, label: 'Apps' },
  { icon: Settings, label: 'Settings' },
  { icon: Users, label: 'Team' },
];

export function LeftRail() {
  return (
    <aside className="left-rail">
      <nav className="left-rail-nav">
        {navItems.map((item) => {
          const isApps = item.label === 'Apps';
          return (
            <Button
              key={item.label}
              variant={isApps ? 'secondary' : 'ghost'}
              size="icon"
              className={`left-rail-btn ${isApps ? 'active text-indigo-400 border-l-2 border-indigo-500 rounded-none w-full' : ''}`}
              title={item.label}
            >
              <item.icon className="h-5 w-5" />
            </Button>
          );
        })}
      </nav>
    </aside>
  );
}
