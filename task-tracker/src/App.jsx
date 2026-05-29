import { useState, useRef, useMemo } from 'react';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import TaskStats from './components/TaskStats';
import TaskFilters from './components/TaskFilters';
import TaskSearch from './components/TaskSearch';
import ProgressDashboard from './components/ProgressDashboard';
import TaskBackup from './components/TaskBackup';
import ThemeToggle from './components/ThemeToggle';
import AnimatedLogo from './components/AnimatedLogo';
import Toast from './components/Toast';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import useTaskStore from './store/taskStore';

function App() {
  const tasks = useTaskStore((state) => state.tasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    category: 'all',
    sortBy: 'date',
  });
  const [toast, setToast] = useState(null);
  const searchInputRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Use useMemo instead of useEffect with setState
  const filteredTasks = useMemo(() => {
    let filtered = [...tasks];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply status filter
    if (filters.status === 'completed') {
      filtered = filtered.filter(task => task.completed);
    } else if (filters.status === 'pending') {
      filtered = filtered.filter(task => !task.completed);
    }

    // Apply priority filter
    if (filters.priority !== 'all') {
      filtered = filtered.filter(task => task.priority === filters.priority);
    }

    // Apply category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(task => task.category === filters.category);
    }

    // Apply sorting
    if (filters.sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (filters.sortBy === 'dueDate') {
      filtered.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    } else if (filters.sortBy === 'priority') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      filtered.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    }

    return filtered;
  }, [tasks, filters, searchQuery]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleAddTask = () => {
    const addButton = document.querySelector('button[class*="bg-gradient-to-r"]');
    if (addButton) addButton.click();
    showToast('Ready to create a new task!', 'info');
  };

  const handleSearchFocus = () => {
    searchInputRef.current?.focus();
  };

  useKeyboardShortcuts(handleAddTask, handleSearchFocus);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <ThemeToggle />
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <header className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <AnimatedLogo />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-3">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
              Task Tracker
            </span>
          </h1>
          
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-md mx-auto">
            Organize, prioritize, and accomplish your goals with ease
          </p>
          
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </header>

        <TaskStats />
        <ProgressDashboard />
        <TaskBackup />
        
        <TaskSearch onSearch={setSearchQuery} searchRef={searchInputRef} />
        <TaskForm onTaskCreated={() => showToast('Task created successfully!', 'success')} />
        
        {tasks.length > 0 && (
          <TaskFilters onFilterChange={handleFilterChange} />
        )}
        
        <div className="mt-6">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
              <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-gray-500 dark:text-gray-400 text-lg">No tasks found</p>
              <p className="text-gray-400 dark:text-gray-500">Create a new task to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} onTaskUpdate={() => showToast('Task updated!', 'success')} />
              ))}
            </div>
          )}
        </div>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
