import { useState } from 'react';
import { 
  Check, Edit2, Trash2, Archive, Bell, TrendingUp, 
  Calendar, Target, Zap, Heart, BookOpen, Briefcase,
  Smile, DollarSign, Activity, Coffee, Moon, Sun
} from 'lucide-react';
import { format } from 'date-fns';
import useHabitStore from '../store/habitStore';

// Category icons mapping
const categoryIcons = {
  health: { icon: Heart, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30', emoji: '💪' },
  learning: { icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30', emoji: '📚' },
  productivity: { icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30', emoji: '⚡' },
  wellness: { icon: Smile, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30', emoji: '🧘' },
  social: { icon: Activity, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30', emoji: '👥' },
  finance: { icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30', emoji: '💰' },
  fitness: { icon: Activity, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30', emoji: '🏋️' },
  meditation: { icon: Coffee, color: 'text-teal-500', bg: 'bg-teal-100 dark:bg-teal-900/30', emoji: '🧘' },
  sleep: { icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-900/30', emoji: '😴' },
  morning: { icon: Sun, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30', emoji: '🌅' },
};

const defaultCategory = { icon: Target, color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-700', emoji: '🎯' };

const categoryColors = {
  health: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300',
  learning: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300',
  productivity: 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300',
  wellness: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300',
  social: 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300',
  finance: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300',
  fitness: 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300',
  meditation: 'bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-300',
  sleep: 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300',
  morning: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300',
};

const HabitCard = ({ habit, onEdit }) => {
  const toggleCompletion = useHabitStore((state) => state.toggleCompletion);
  const deleteHabit = useHabitStore((state) => state.deleteHabit);
  const archiveHabit = useHabitStore((state) => state.archiveHabit);
  const [showMenu, setShowMenu] = useState(false);
  
  const isCompletedToday = habit.completions.includes(format(new Date(), 'yyyy-MM-dd'));
  
  const completionRate = habit.frequency === 'daily' 
    ? Math.min(100, (habit.completions.length / 30) * 100)
    : habit.frequency === 'weekly'
    ? Math.min(100, (habit.completions.length / 4) * 100)
    : Math.min(100, (habit.completions.length / 3) * 100);
  
  const CategoryIcon = (categoryIcons[habit.category] || defaultCategory).icon;
  const categoryStyle = categoryIcons[habit.category] || defaultCategory;
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      deleteHabit(habit.id);
    }
  };
  
  const handleArchive = () => {
    archiveHabit(habit.id);
    setShowMenu(false);
  };
  
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] overflow-hidden ${
      habit.archived ? 'opacity-60' : ''
    }`}>
      {/* Colorful top bar based on category */}
      <div className={`h-1 ${categoryStyle.bg.replace('bg-', 'bg-').replace('/30', '')} bg-opacity-100`}></div>
      
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 flex-1">
            {/* Category Icon Circle */}
            <div className={`w-12 h-12 rounded-full ${categoryStyle.bg} flex items-center justify-center shadow-sm`}>
              <CategoryIcon className={`w-6 h-6 ${categoryStyle.color}`} />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                  {habit.name}
                </h3>
                {habit.reminder && (
                  <Bell size={14} className="text-gray-400" title={`Reminder at ${habit.reminder}`} />
                )}
              </div>
              {habit.description && (
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 line-clamp-2">
                  {habit.description}
                </p>
              )}
            </div>
          </div>
          
          {/* Menu Button */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
            >
              ⋮
            </button>
            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
                <button
                  onClick={() => { onEdit?.(habit); setShowMenu(false); }}
                  className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 rounded-t-lg"
                >
                  <Edit2 size={16} /> Edit
                </button>
                <button
                  onClick={handleArchive}
                  className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <Archive size={16} /> {habit.archived ? 'Unarchive' : 'Archive'}
                </button>
                <button
                  onClick={handleDelete}
                  className="w-full px-4 py-2 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 rounded-b-lg"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${categoryColors[habit.category] || categoryColors.health}`}>
            {habit.category}
          </span>
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            {habit.frequency}
          </span>
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center gap-1">
            <TrendingUp size={12} /> Streak: {habit.streak}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span>Completion Rate</span>
            <span className="font-semibold text-green-600 dark:text-green-400">
              {Math.round(completionRate)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
        
        {/* Check-in Button */}
        <button
          onClick={() => toggleCompletion(habit.id)}
          disabled={habit.archived}
          className={`w-full py-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
            isCompletedToday
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          } ${habit.archived ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Check size={18} />
          {isCompletedToday ? 'Completed Today! 🎉' : 'Mark as Complete'}
        </button>
        
        {/* Stats Footer */}
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-around text-xs">
          <div className="text-center">
            <div className="font-semibold text-gray-800 dark:text-white">{habit.completions.length}</div>
            <div className="text-gray-500 dark:text-gray-400">Total</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-800 dark:text-white flex items-center gap-1 justify-center">
              <TrendingUp size={12} /> {habit.streak}
            </div>
            <div className="text-gray-500 dark:text-gray-400">Current Streak</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-800 dark:text-white">{habit.longestStreak}</div>
            <div className="text-gray-500 dark:text-gray-400">Best Streak</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitCard;
