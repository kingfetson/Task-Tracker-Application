import { useEffect } from 'react';

export const useKeyboardShortcuts = ({ onAdd, onSearch, onToggleTheme }) => {
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl/Cmd + N: New habit
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        onAdd?.();
      }
      
      // Ctrl/Cmd + F: Focus search (if implemented)
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        onSearch?.();
      }
      
      // Ctrl/Cmd + D: Toggle dark mode
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        onToggleTheme?.();
      }
      
      // ?: Show shortcuts help
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const shortcuts = [
          '🎯 Keyboard Shortcuts:',
          '• Ctrl/Cmd + N: Create new habit',
          '• Ctrl/Cmd + D: Toggle dark mode',
          '• ? : Show this help menu',
          '',
          '💡 Pro tip: Click on any habit to check-in!'
        ].join('\n');
        alert(shortcuts);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onAdd, onSearch, onToggleTheme]);
};
