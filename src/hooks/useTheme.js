import { useCallback, useEffect, useState } from 'react';

const THEME_KEY = 'growwfloww.theme';
const LEGACY_THEME_KEY = 'growwfloww.mobile.theme';

function readTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_KEY)
      ?? window.localStorage.getItem(LEGACY_THEME_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/** One shared preference for the desktop and mobile/tablet presentations. */
export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage failures; the in-memory theme still works.
    }
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    [],
  );

  return { theme, toggleTheme };
}
