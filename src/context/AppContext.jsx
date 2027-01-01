import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { AppContext, PAGES } from './appState';
import { loadTasks, saveTasks } from '../utils/taskStorage';
import {
  getCategoryProgress,
  getOverallProgress,
  getTaskStatus,
  makeId,
} from '../utils/progressUtils';

const PAGE_KEY = 'growwfloww.activePage';

function readPage() {
  try {
    const stored = window.localStorage.getItem(PAGE_KEY);
    return PAGES.includes(stored) ? stored : 'dashboard';
  } catch {
    return 'dashboard';
  }
}

/**
 * The single source of truth for the whole application. Desktop and
 * mobile/tablet presentations only read from this context — they never own
 * their own tasks, stats, theme or navigation state.
 */
export function AppProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks);
  const [activePage, setActivePage] = useState(readPage);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PAGE_KEY, activePage);
    } catch {
      // Ignore storage failures.
    }
  }, [activePage]);

  const addTask = useCallback(({ name, category, dueDate }) => {
    const newTask = {
      id: makeId(),
      name,
      category,
      dueDate: dueDate || '',
      progress: 0,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const updateProgress = useCallback((id, progress) => {
    setTasks((prev) => prev.map((task) => (
      task.id === id
        ? { ...task, progress: Math.max(0, Math.min(100, Number(progress))) }
        : task
    )));
  }, []);

  const navigate = useCallback((page) => {
    setActivePage(PAGES.includes(page) ? page : 'dashboard');
  }, []);

  const stats = useMemo(() => {
    const overall = getOverallProgress(tasks);
    const study = getCategoryProgress(tasks, 'Study');
    const work = getCategoryProgress(tasks, 'Work');
    const personal = getCategoryProgress(tasks, 'Personal');
    const completed = tasks.filter((t) => getTaskStatus(t.progress) === 'Completed').length;
    const active = tasks.filter((t) => getTaskStatus(t.progress) === 'In Progress').length;
    const pending = tasks.filter((t) => getTaskStatus(t.progress) === 'Pending').length;
    return { overall, study, work, personal, completed, active, pending, total: tasks.length };
  }, [tasks]);

  const notifications = useMemo(() => {
    const pending = stats.pending;
    const inProgress = stats.active;
    const plural = (count) => (count === 1 ? 'task' : 'tasks');
    return [
      {
        id: 'pending',
        title: pending ? `${pending} ${plural(pending)} waiting to start` : 'Nothing pending right now',
        body: 'Review your task list and plan what comes next.',
        tone: 'orange',
      },
      {
        id: 'progress',
        title: `${inProgress} ${plural(inProgress)} in progress`,
        body: 'Keep updating progress as you move through the day.',
        tone: 'purple',
      },
      {
        id: 'completed',
        title: `${stats.completed} ${plural(stats.completed)} completed`,
        body: stats.total > 0 && stats.completed === stats.total
          ? 'Everything is done for today.'
          : `Overall completion is at ${stats.overall}%.`,
        tone: 'green',
      },
    ];
  }, [stats.pending, stats.active, stats.completed, stats.total, stats.overall]);

  const value = useMemo(() => ({
    tasks,
    stats,
    notifications,
    activePage,
    theme,
    addTask,
    updateProgress,
    navigate,
    toggleTheme,
  }), [
    tasks,
    stats,
    notifications,
    activePage,
    theme,
    addTask,
    updateProgress,
    navigate,
    toggleTheme,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
