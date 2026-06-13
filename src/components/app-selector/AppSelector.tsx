import { useState, useEffect } from 'react';
import { Search, Plus, ChevronRight } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { useApps } from '../../hooks/use-apps';
import { useAppStore } from '../../store/app-store';
import { useQueryClient } from '@tanstack/react-query';

export function AppSelector() {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: apps, isLoading, isError, refetch } = useApps();
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedAppId = useAppStore((s) => s.setSelectedAppId);
  const queryClient = useQueryClient();

  // Auto-select the first app if none is selected
  useEffect(() => {
    if (apps && apps.length > 0 && !selectedAppId) {
      setSelectedAppId(apps[0].id);
    }
  }, [apps, selectedAppId, setSelectedAppId]);

  const filteredApps = apps?.filter((app) =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddApp = async () => {
    const name = prompt('Enter name for the new application:');
    if (!name || !name.trim()) return;

    try {
      const response = await fetch('/api/apps', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: name.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to create application');
      }

      const data = await response.json();
      // Invalidate app list query
      await queryClient.invalidateQueries({ queryKey: ['apps'] });
      // Select the newly created app
      if (data.app && data.app.id) {
        setSelectedAppId(data.app.id);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred while creating the application.';
      alert(message);
    }
  };

  return (
    <div className="app-selector">
      <h2 className="app-selector-title">Application</h2>

      <div className="app-selector-search">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <Button size="icon" className="add-app-btn" onClick={handleAddApp} title="Add Application">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="app-list">
        {isLoading && (
          <>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="app-list-item-skeleton">
                <Skeleton className="h-6 w-6 rounded" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </>
        )}

        {isError && (
          <div className="app-list-error">
            <p>Failed to load apps</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        )}

        {filteredApps?.map((app) => (
          <button
            key={app.id}
            className={`app-list-item ${selectedAppId === app.id ? 'active' : ''}`}
            onClick={() => setSelectedAppId(app.id)}
          >
            <span
              className="app-icon"
              style={{ backgroundColor: app.color + '22', color: app.color }}
            >
              {app.icon}
            </span>
            <span className="app-name">{app.name}</span>
            <ChevronRight className="app-chevron" />
          </button>
        ))}
      </div>
    </div>
  );
}
