import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Calendar, Target, Flame } from 'lucide-react';
import useHabitStore from '../store/habitStore';
import { format, subDays, eachDayOfInterval } from 'date-fns';

const StatisticsDashboard = () => {
  const habits = useHabitStore((state) => state.habits);
  const userStats = useHabitStore((state) => state.userStats);
  
  // Calculate weekly data
  const weeklyData = [];
  for (let i = 6; i >= 0; i--) {
    const date = subDays(new Date(), i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const completions = habits.filter(habit => 
      habit.completions.includes(dateStr) && !habit.archived
    ).length;
    
    weeklyData.push({
      day: format(date, 'EEE'),
      completions,
      date: dateStr,
    });
  }
  
  // Category breakdown
  const categoryData = {};
  habits.forEach(habit => {
    if (!habit.archived) {
      categoryData[habit.category] = (categoryData[habit.category] || 0) + habit.completions.length;
    }
  });
  
  const categoryChartData = Object.entries(categoryData).map(([category, count]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1),
    completions: count,
  }));
  
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-2">
            <Target className="text-blue-500" size={20} />
            <span className="text-2xl font-bold text-gray-800">{habits.filter(h => !h.archived).length}</span>
          </div>
          <p className="text-gray-500 text-sm">Active Habits</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-2">
            <Flame className="text-orange-500" size={20} />
            <span className="text-2xl font-bold text-gray-800">{userStats.currentStreak}</span>
          </div>
          <p className="text-gray-500 text-sm">Current Streak</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="text-green-500" size={20} />
            <span className="text-2xl font-bold text-gray-800">{userStats.totalCompletions}</span>
          </div>
          <p className="text-gray-500 text-sm">Total Completions</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="text-purple-500" size={20} />
            <span className="text-2xl font-bold text-gray-800">{userStats.longestStreak}</span>
          </div>
          <p className="text-gray-500 text-sm">Longest Streak</p>
        </div>
      </div>
      
      {/* Weekly Activity Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h4 className="font-semibold text-gray-800 mb-4">Weekly Activity</h4>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="completions" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Category Breakdown */}
      {categoryChartData.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Completions by Category</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={categoryChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="completions" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default StatisticsDashboard;