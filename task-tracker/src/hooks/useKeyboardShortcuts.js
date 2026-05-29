import { useEffect } from 'react';

export const useKeyboardShortcuts = (onAddTask, onSearchFocus) => {
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl/Cmd + N: New task
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        onAddTask();
      }
      // Ctrl/Cmd + F: Focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        onSearchFocus();
      }
      // ?: Show shortcuts
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const shortcuts = [
          '🎯 Keyboard Shortcuts:',
          '• Ctrl/Cmd + N: Create new task',
          '• Ctrl/Cmd + F: Focus search',
          '• ? : Show this help menu',
          '',
          '💡 Tip: Click on any task to edit it!'
        ].join('\n');
        alert(shortcuts);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onAddTask, onSearchFocus]);
};
