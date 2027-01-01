import { useState } from 'react';

/**
 * Shared presentation-agnostic form state for adding a task.
 * Used by the untouched desktop form and the mobile/tablet form so the
 * validation + confirmation behaviour stays identical across both skins.
 */
export function useTaskForm(onAddTask) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const [pendingTask, setPendingTask] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setError('Please enter a task name.');
      return;
    }
    if (!category) {
      setError('Please select a category.');
      return;
    }

    setError('');
    setPendingTask({
      name: trimmed,
      category,
      dueDate,
    });
  };

  const confirmAdd = () => {
    if (!pendingTask) return;
    onAddTask(pendingTask);
    setName('');
    setCategory('');
    setDueDate('');
    setPendingTask(null);
    setError('');
  };

  const cancelPending = () => setPendingTask(null);

  return {
    name,
    category,
    dueDate,
    error,
    pendingTask,
    setName,
    setCategory,
    setDueDate,
    setError,
    handleSubmit,
    confirmAdd,
    cancelPending,
  };
}
