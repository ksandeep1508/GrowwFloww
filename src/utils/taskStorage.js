import { SAMPLE_TASKS, makeId } from './progressUtils';

export const STORAGE_KEY = 'growwfloww.tasks';
export const LEGACY_STORAGE_KEY = 'dayplanner.tasks';

export function loadTasks() {
  if (typeof window === 'undefined') return SAMPLE_TASKS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
      ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return SAMPLE_TASKS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return SAMPLE_TASKS;
    // Basic sanitization to avoid broken UI from malformed storage.
    return parsed
      .filter((t) => t && typeof t === 'object' && typeof t.name === 'string')
      .map((t) => ({
        id: typeof t.id === 'string' ? t.id : makeId(),
        name: t.name,
        category: ['Study', 'Work', 'Personal'].includes(t.category) ? t.category : 'Personal',
        progress: Math.max(0, Math.min(100, Number(t.progress) || 0)),
        dueDate: typeof t.dueDate === 'string' ? t.dueDate : '',
        createdAt: typeof t.createdAt === 'string' ? t.createdAt : new Date().toISOString(),
      }));
  } catch {
    return SAMPLE_TASKS;
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage failures; tasks still work in memory.
  }
}
