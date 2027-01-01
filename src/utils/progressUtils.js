export const CATEGORY_COLORS = {
  Study: '#3478F6',
  Work: '#FF923E',
  Personal: '#20BDBB',
};

export const CATEGORIES = ['Study', 'Work', 'Personal'];

export function getCategoryProgress(tasks, category) {
  const items = tasks.filter((t) => t.category === category);
  if (items.length === 0) return 0;
  const total = items.reduce((sum, t) => sum + Number(t.progress || 0), 0);
  return Math.round(total / items.length);
}

export function getOverallProgress(tasks) {
  if (tasks.length === 0) return 0;
  const total = tasks.reduce((sum, t) => sum + Number(t.progress || 0), 0);
  return Math.round(total / tasks.length);
}

export function getTaskStatus(progress) {
  if (progress >= 100) return 'Completed';
  if (progress > 0) return 'In Progress';
  return 'Pending';
}

export function formatAddedTime(isoString) {
  if (!isoString) return 'Added today';
  const date = new Date(isoString);
  const now = new Date();
  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (sameDay) return `Added Today • ${time}`;
  const day = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  return `Added ${day} • ${time}`;
}

export function formatHeaderDate(date = new Date()) {
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const SAMPLE_TASKS = [
  {
    id: 'sample-1',
    name: 'Study DSA – Trees',
    category: 'Study',
    progress: 70,
    dueDate: '',
    createdAt: new Date(new Date().setHours(9, 15, 0, 0)).toISOString(),
  },
  {
    id: 'sample-2',
    name: 'Work on Project',
    category: 'Work',
    progress: 40,
    dueDate: '',
    createdAt: new Date(new Date().setHours(11, 30, 0, 0)).toISOString(),
  },
  {
    id: 'sample-3',
    name: 'Gym Workout',
    category: 'Personal',
    progress: 80,
    dueDate: '',
    createdAt: new Date(new Date().setHours(7, 0, 0, 0)).toISOString(),
  },
];
