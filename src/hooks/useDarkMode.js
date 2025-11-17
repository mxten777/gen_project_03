import { useEffect, useState } from 'react';

export default function useDarkMode() {
  const [isDark, setIsDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setIsDark(e.matches);
    mq.addEventListener('change', handler);
    document.documentElement.classList.toggle('dark', isDark);
    return () => mq.removeEventListener('change', handler);
  }, [isDark]);

  return [isDark, setIsDark];
}
