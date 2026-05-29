import { useState } from 'react';
import { Check, Edit2, Trash2, Archive, Bell, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import useHabitStore from '../store/habitStore';

const categoryColors = {
  health: 'bg-red-100 text-red-700 border-red-200',
  learning: 'bg-blue-100 text-blue-700 border-blue-200',
  productivity: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  wellness: 'bg-green-100 text-green-700 border-green-200',
  social: 'bg-purple-100 text-purple-700 border-purple-200',
  finance: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const categoryIcons = {
  health: '💪',
  learning: '📚',
  productivity: '⚡',
  wellness: '🧘',
  social: '👥',
  finance: '💰',
};

const HabitCard = ({ habit, onEdit }) => {
  const toggleCompletion = useHabitStore((state) => state.toggleCompletion);
  const deleteHabit = useHabitStore((state) => state.deleteHabit);
  const archiveHabit = useHabitStore((state) => state.archiveHabit);
  const [showMenu, setShowMenu] = useState(false);
  
  const isCompletedToday = habit.completions.includes(format(new Date(), 'yyyy-MM-dd'));
  
  const completionRate = habit.frequency === 'daily' 
    ? (habit.completions.length / 30) * 100 
    : habit.frequency === 'weekly'
    ? (habit.completions.length / 4) * 100
    : (habit.completions.length / 3) * 100;

  return (
    <div className={`bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-all transform hover:scale-[1.02] ${habit.archived ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{categoryIcons[habit.category]}</span>
            <h3 className="text-lg font-bold text-gray-800">{habit.name}</h3>
            {habit.reminder && (
              <Bell size={14} className="text-gray-400" />
            )}
          </div>
          {habit.description && (
            <p className="text-gray-500 text-sm mb-2">{habit.description}</p>
          )}
          <div className="flex flex-wrap gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${categoryColors[habit.category]}`}>
              {habit.category}
            </span>
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              {habit.frequency}
            </span>
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-600">
              🔥 Streak: {habit.streak}
            </span>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            ⋮
          </button>
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
              <button
                onClick={() => { onEdit(habit); setShowMenu(false); }}
                className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 flex items-center gap-2 rounded-t-lg"
              >
                <Edit2 size={16} /> Edit
              </button>
              <button
                onClick={() => { archiveHabit(habit.id); setShowMenu(false); }}
                className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 flex items-center gap-2"
              >
                <Archive size={16} /> {habit.archived ? 'Unarchive' : 'Archive'}
              </button>
              <button
                onClick={() => { deleteHabit(habit.id); setShowMenu(false); }}
                className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center gap-2 rounded-b-lg"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Completion Rate</span>
          <span>{Math.min(100, Math.round(completionRate))}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, completionRate)}%` }}
          />
        </div>
      </div>
      
      {/* Check-in Button */}
      <button
        onClick={() => toggleCompletion(habit.id)}
        disabled={habit.archived}
        className={`w-full py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
          isCompletedToday
            ? 'bg-green-500 text-white hover:bg-green-600'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        } ${habit.archived ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Check size={18} />
        {isCompletedToday ? 'Completed Today! 🎉' : 'Check-in'}
      </button>
      
      {/* Stats */}
      <div className="mt-3 pt-3 border-t border-gray-100 flex justify-around text-xs text-gray-500">
        <div className="text-center">
          <div className="font-semibold text-gray-700">{habit.completions.length}</div>
          <div>Total</div>
        </div>
        <div className="text-center">
          <div className="font-semibold text-gray-700 flex items-center gap-1 justify-center">
            <TrendingUp size={12} /> {habit.streak}
          </div>
          <div>Current Streak</div>
        </div>
        <div className="text-center">
          <div className="font-semibold text-gray-700">{habit.longestStreak}</div>
          <div>Best Streak</div>
        </div>
      </div>
    </div>
  );
};

export default HabitCard;