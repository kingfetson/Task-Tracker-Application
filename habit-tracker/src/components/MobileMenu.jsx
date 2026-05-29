import { Menu, X, Home, BarChart3, Award, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

const MobileMenu = ({ activeTab, onTabChange, isDark, onToggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const tabs = [
    { id: 'habits', label: 'Habits', icon: Home },
    { id: 'stats', label: 'Stats', icon: BarChart3 },
    { id: 'badges', label: 'Badges', icon: Award },
  ];

  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-full shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      
      {isOpen && (
        <div className="absolute bottom-16 left-0 right-0 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-2 animate-slide-in">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onTabChange(tab.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <Icon size={20} />
                <span className="font-semibold">{tab.label}</span>
              </button>
            );
          })}
          
          <button
            onClick={() => {
              onToggleTheme();
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            <span className="font-semibold">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
