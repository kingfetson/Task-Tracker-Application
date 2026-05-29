import { useState, useEffect, lazy, Suspense } from 'react';
import { Plus, BarChart3, Award, Calendar, Sun, Moon, Download, Upload, HelpCircle } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import HabitForm from './components/HabitForm';
import HabitCard from './components/HabitCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorBoundary from './components/ErrorBoundary';
import ConfirmationModal from './components/ConfirmationModal';
import MobileMenu from './components/MobileMenu';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { exportData, importData } from './utils/dataManager';
import useHabitStore from './store/habitStore';
import AnimatedHabitHeader from './components/AnimatedHabitHeader';

// Lazy load heavy components
const HeatmapCalendar = lazy(() => import('./components/HeatmapCalendar'));
const AchievementBadges = lazy(() => import('./components/AchievementBadges'));
const StatisticsDashboard = lazy(() => import('./components/StatisticsDashboard'));

const AppContent = () => {
  const { isDark, setIsDark } = useTheme();
  const habits = useHabitStore((state) => state.habits);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('habits');
  const [showExportModal, setShowExportModal] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  
  const activeHabits = habits.filter(h => !h.archived);
  const archivedHabits = habits.filter(h => h.archived);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onAdd: () => setShowForm(true),
    onToggleTheme: () => setIsDark(!isDark),
  });

  // Show welcome toast on first visit
  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited) {
      toast.success('Welcome to Habit Tracker! 🎉', {
        duration: 5000,
        icon: '🌱',
      });
      localStorage.setItem('hasVisited', 'true');
    }
  }, []);

  const handleExport = () => {
    exportData(habits, useHabitStore.getState().userStats);
    toast.success('Data exported successfully!');
    setShowExportModal(false);
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    importData(file, (importedHabits) => {
      const clearHabits = useHabitStore.getState().clearHabits;
      if (clearHabits) {
        clearHabits();
        importedHabits.forEach(habit => {
          useHabitStore.getState().addHabit(habit);
        });
        toast.success(`Imported ${importedHabits.length} habits successfully!`);
      }
    }).catch(error => {
      toast.error('Failed to import data: ' + error.message);
    });
    event.target.value = '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: isDark ? '#1f2937' : '#fff',
            color: isDark ? '#fff' : '#1f2937',
          },
        }}
      />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl pb-20 md:pb-8">
        {/* Animated Header - Professional Logo Section */}
        <AnimatedHabitHeader />
        
        {/* Action Buttons - Moved to top right for better UX */}
        <div className="fixed top-4 right-4 z-50 flex gap-2">
          <button
            onClick={() => setShowHelp(true)}
            className="p-2 rounded-lg bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 transition-all shadow-md"
            title="Help & Shortcuts (?)"
          >
            <HelpCircle size={20} />
          </button>
          <button
            onClick={() => setShowExportModal(true)}
            className="p-2 rounded-lg bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 transition-all shadow-md"
            title="Export/Import Data"
          >
            <Download size={20} />
          </button>
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-lg bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 transition-all shadow-md"
            title="Toggle Theme (Ctrl/Cmd + D)"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        
        {/* Navigation Tabs - Desktop */}
        <div className="hidden md:flex justify-center gap-2 mb-6 mt-8">
          {['habits', 'stats', 'badges'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all capitalize ${
                activeTab === tab
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {tab === 'habits' ? 'My Habits' : tab === 'stats' ? 'Statistics' : 'Badges'}
            </button>
          ))}
        </div>
        
        {/* Add Habit Button */}
        {activeTab === 'habits' && (
          <button
            onClick={() => setShowForm(true)}
            className="mb-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 font-semibold shadow-lg flex items-center gap-2 mx-auto"
          >
            <Plus size={20} /> Add New Habit
          </button>
        )}
        
        {/* Content */}
        <ErrorBoundary>
          <Suspense fallback={<LoadingSkeleton />}>
            {activeTab === 'habits' && (
              <>
                {activeHabits.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                      <span>Active Habits</span>
                      <span className="text-sm bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded-full">
                        {activeHabits.length}
                      </span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeHabits.map((habit) => (
                        <HabitCard key={habit.id} habit={habit} />
                      ))}
                    </div>
                  </div>
                )}
                
                {archivedHabits.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Archived Habits</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {archivedHabits.map((habit) => (
                        <HabitCard key={habit.id} habit={habit} />
                      ))}
                    </div>
                  </div>
                )}
                
                <HeatmapCalendar />
                
                {activeHabits.length === 0 && archivedHabits.length === 0 && (
                  <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
                    <div className="text-6xl mb-4">🌱</div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No habits yet</h3>
                    <p className="text-gray-500 dark:text-gray-400">Click the button above to create your first habit!</p>
                  </div>
                )}
              </>
            )}
            
            {activeTab === 'stats' && <StatisticsDashboard />}
            {activeTab === 'badges' && <AchievementBadges />}
          </Suspense>
        </ErrorBoundary>
      </div>
      
      {/* Mobile Menu */}
      <MobileMenu 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
      />
      
      {/* Habit Form Modal */}
      {showForm && <HabitForm onClose={() => setShowForm(false)} />}
      
      {/* Export Modal */}
      <ConfirmationModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onConfirm={handleExport}
        title="Export Data"
        message="This will download all your habit data as a JSON file. Would you like to continue?"
        type="info"
      />
      
      {/* Help Modal */}
      <ConfirmationModal
        isOpen={showHelp}
        onClose={() => setShowHelp(false)}
        onConfirm={() => setShowHelp(false)}
        title="Keyboard Shortcuts"
        message="⌨️ Ctrl/Cmd + N: New habit\n🌓 Ctrl/Cmd + D: Toggle dark mode\n❓ ?: Show this help menu\n\n💡 Pro tip: Click on any habit card to check-in!"
        type="info"
      />
      
      {/* Hidden file input for import */}
      <input
        type="file"
        id="import-file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
