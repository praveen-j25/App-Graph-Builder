import { http, HttpResponse, delay } from 'msw';
import { mockApps, getGraphForApp, registerEmptyGraph } from './data';

export const handlers = [
  // GET /api/apps — returns list of applications
  http.get('/api/apps', async () => {
    await delay(400);
    return HttpResponse.json({ apps: mockApps });
  }),

  // POST /api/apps — creates a new application
  http.post('/api/apps', async ({ request }) => {
    await delay(300);

    const body = await request.json() as { name: string; icon?: string; color?: string };
    if (!body.name || !body.name.trim()) {
      return HttpResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const trimmedName = body.name.trim();
    const baseId = trimmedName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    // Make the id unique by appending a suffix if a collision exists
    let id = baseId;
    let suffix = 1;
    while (mockApps.some(app => app.id === id)) {
      id = `${baseId}-${suffix}`;
      suffix++;
    }

    const newApp = {
      id,
      name: trimmedName,
      icon: body.icon || '🚀',
      color: body.color || '#8b5cf6',
    };

    mockApps.push(newApp);
    registerEmptyGraph(newApp.id);
    return HttpResponse.json({ app: newApp });
  }),

  // GET /api/apps/:appId/graph — returns nodes + edges for an app
  http.get('/api/apps/:appId/graph', async ({ params }) => {
    await delay(500);
    const { appId } = params;
    const graph = getGraphForApp(appId as string);
    return HttpResponse.json(graph);
  }),
];
