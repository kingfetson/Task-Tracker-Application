import { useState } from 'react';
import { X, Clock, Heart, BookOpen, Zap, Smile, Activity, DollarSign, Coffee, Moon, Sun, Target } from 'lucide-react';
import useHabitStore from '../store/habitStore';

const categories = [
  { id: 'health', name: 'Health', icon: Heart, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' },
  { id: 'learning', name: 'Learning', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  { id: 'productivity', name: 'Productivity', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
  { id: 'wellness', name: 'Wellness', icon: Smile, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
  { id: 'social', name: 'Social', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
  { id: 'finance', name: 'Finance', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
  { id: 'fitness', name: 'Fitness', icon: Activity, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
  { id: 'meditation', name: 'Meditation', icon: Coffee, color: 'text-teal-500', bg: 'bg-teal-100 dark:bg-teal-900/30' },
  { id: 'sleep', name: 'Sleep', icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
  { id: 'morning', name: 'Morning Routine', icon: Sun, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' },
];

const frequencies = [
  { id: 'daily', name: 'Daily', icon: '📅', description: 'Every day' },
  { id: 'weekly', name: 'Weekly', icon: '📆', description: 'Once a week' },
  { id: 'monthly', name: 'Monthly', icon: '📊', description: 'Once a month' },
];

const HabitForm = ({ onClose, editingHabit }) => {
  const addHabit = useHabitStore((state) => state.addHabit);
  const [formData, setFormData] = useState({
    name: editingHabit?.name || '',
    description: editingHabit?.description || '',
    category: editingHabit?.category || 'health',
    frequency: editingHabit?.frequency || 'daily',
    goal: editingHabit?.goal || 1,
    reminder: editingHabit?.reminder || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    addHabit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {editingHabit ? 'Edit Habit' : 'Create New Habit'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Habit Name */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Habit Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Morning Meditation, Read 30 mins, Go to Gym"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              required
            />
          </div>
          
          {/* Description */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Description (Optional)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What's your motivation for this habit?"
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>
          
          {/* Category */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Category
            </label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat.id })}
                    className={`p-3 rounded-lg text-center transition-all flex items-center gap-2 ${
                      formData.category === cat.id
                        ? `${cat.bg} ${cat.color} border-2 border-current shadow-md`
                        : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Frequency */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Frequency
            </label>
            <div className="grid grid-cols-3 gap-3">
              {frequencies.map((freq) => (
                <button
                  key={freq.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, frequency: freq.id })}
                  className={`p-3 rounded-lg text-center transition-all ${
                    formData.frequency === freq.id
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md transform scale-105'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="text-xl">{freq.icon}</div>
                  <div className="text-sm mt-1 font-semibold">{freq.name}</div>
                  <div className="text-xs mt-0.5 opacity-75">{freq.description}</div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Reminder Time */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Reminder Time (Optional)
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="time"
                value={formData.reminder}
                onChange={(e) => setFormData({ ...formData, reminder: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Set a time to receive a reminder for this habit
            </p>
          </div>
          
          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 font-semibold"
            >
              {editingHabit ? 'Update Habit' : 'Create Habit'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HabitForm;
