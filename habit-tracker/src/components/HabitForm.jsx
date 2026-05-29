import { useState } from 'react';
import { X, Calendar, Clock, Flag } from 'lucide-react';
import useHabitStore from '../store/habitStore';

const categories = [
  { id: 'health', name: 'Health', icon: '💪', color: 'bg-red-500' },
  { id: 'learning', name: 'Learning', icon: '📚', color: 'bg-blue-500' },
  { id: 'productivity', name: 'Productivity', icon: '⚡', color: 'bg-yellow-500' },
  { id: 'wellness', name: 'Wellness', icon: '🧘', color: 'bg-green-500' },
  { id: 'social', name: 'Social', icon: '👥', color: 'bg-purple-500' },
  { id: 'finance', name: 'Finance', icon: '💰', color: 'bg-emerald-500' },
];

const frequencies = [
  { id: 'daily', name: 'Daily', icon: '📅' },
  { id: 'weekly', name: 'Weekly', icon: '📆' },
  { id: 'monthly', name: 'Monthly', icon: '📊' },
];

const HabitForm = ({ onClose }) => {
  const addHabit = useHabitStore((state) => state.addHabit);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'health',
    frequency: 'daily',
    goal: 1,
    reminder: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    addHabit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-slide-in">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Create New Habit</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Habit Name */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Habit Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Morning Meditation, Read 30 mins, Go to Gym"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
          
          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What's your motivation for this habit?"
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          
          {/* Category */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat.id })}
                  className={`p-3 rounded-lg text-center transition-all ${
                    formData.category === cat.id
                      ? `${cat.color} text-white shadow-md transform scale-105`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-2xl">{cat.icon}</div>
                  <div className="text-sm mt-1">{cat.name}</div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Frequency */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Frequency</label>
            <div className="grid grid-cols-3 gap-3">
              {frequencies.map((freq) => (
                <button
                  key={freq.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, frequency: freq.id })}
                  className={`p-3 rounded-lg text-center transition-all ${
                    formData.frequency === freq.id
                      ? 'bg-green-500 text-white shadow-md transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-xl">{freq.icon}</div>
                  <div className="text-sm mt-1">{freq.name}</div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Reminder Time */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Reminder Time (Optional)</label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="time"
                value={formData.reminder}
                onChange={(e) => setFormData({ ...formData, reminder: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 font-semibold"
            >
              Create Habit
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-all font-semibold"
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