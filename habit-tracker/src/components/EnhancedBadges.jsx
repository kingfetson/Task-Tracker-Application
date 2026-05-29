import { useState } from 'react';
import { 
  Award, Lock, TrendingUp, Clock, Target, Zap, 
  Trophy, Star, Medal, Sparkles, Flame, Crown,
  Calendar, Sun, Moon, Leaf, Rocket, Gift
} from 'lucide-react';
import useHabitStore, { BADGES } from '../store/habitStore';

// Map badge icons to Lucide icons
const getBadgeIcon = (iconName) => {
  const iconMap = {
    '🌱': Leaf,
    '📦': Gift,
    '🏆': Trophy,
    '✅': Award,
    '💯': Target,
    '💪': Zap,
    '👑': Crown,
    '🔥': Flame,
    '⚡': Sparkles,
    '🏅': Medal,
    '⭐': Star,
    '🎨': Rocket,
    '🌅': Sun,
    '🦉': Moon,
  };
  return iconMap[iconName] || Award;
};

const EnhancedBadges = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const userStats = useHabitStore((state) => state.userStats);
  const earnedBadges = userStats.badges || [];
  
  const categories = {
    all: { name: 'All Badges', icon: Award, color: 'text-gray-500' },
    beginner: { name: 'Beginner', icon: Target, color: 'text-green-500' },
    intermediate: { name: 'Intermediate', icon: TrendingUp, color: 'text-blue-500' },
    advanced: { name: 'Advanced', icon: Zap, color: 'text-purple-500' },
    elite: { name: 'Elite', icon: Crown, color: 'text-yellow-500' },
  };
  
  // Filter badges by category
  const filteredBadges = selectedCategory === 'all' 
    ? BADGES 
    : BADGES.filter(badge => badge.category === selectedCategory);
  
  const getProgressForBadge = (badge) => {
    const stats = userStats;
    switch(badge.id) {
      case 'first-habit': return Math.min(100, (stats.totalHabits / 1) * 100);
      case 'habit-collector': return Math.min(100, (stats.totalHabits / 5) * 100);
      case 'habit-master': return Math.min(100, (stats.totalHabits / 10) * 100);
      case 'first-checkin': return Math.min(100, (stats.totalCompletions / 1) * 100);
      case 'century-club': return Math.min(100, (stats.totalCompletions / 100) * 100);
      case 'dedication': return Math.min(100, (stats.totalCompletions / 500) * 100);
      case 'legendary': return Math.min(100, (stats.totalCompletions / 1000) * 100);
      case 'week-warrior': return Math.min(100, (stats.currentStreak / 7) * 100);
      case 'month-master': return Math.min(100, (stats.currentStreak / 30) * 100);
      case 'streak-legend': return Math.min(100, (stats.longestStreak / 100) * 100);
      case 'perfect-week': return Math.min(100, (stats.perfectWeeks / 1) * 100);
      case 'diverse': return Math.min(100, (stats.uniqueCategories / 4) * 100);
      case 'early-bird': return Math.min(100, (stats.earlyCompletions / 10) * 100);
      case 'night-owl': return Math.min(100, (stats.nightCompletions / 10) * 100);
      default: return 0;
    }
  };
  
  const getRequirementText = (badge) => {
    const stats = userStats;
    switch(badge.id) {
      case 'first-habit': return 'Create your first habit';
      case 'habit-collector': return `${stats.totalHabits}/5 habits created`;
      case 'habit-master': return `${stats.totalHabits}/10 habits created`;
      case 'first-checkin': return 'Complete your first habit check-in';
      case 'century-club': return `${stats.totalCompletions}/100 completions`;
      case 'dedication': return `${stats.totalCompletions}/500 completions`;
      case 'legendary': return `${stats.totalCompletions}/1000 completions`;
      case 'week-warrior': return `${stats.currentStreak}/7 day streak`;
      case 'month-master': return `${stats.currentStreak}/30 day streak`;
      case 'streak-legend': return `${stats.longestStreak}/100 day streak`;
      case 'perfect-week': return `Complete all habits for 7 days`;
      case 'diverse': return `${stats.uniqueCategories}/4 categories`;
      case 'early-bird': return `${stats.earlyCompletions}/10 early completions`;
      case 'night-owl': return `${stats.nightCompletions}/10 night completions`;
      default: return badge.description;
    }
  };
  
  const earnedCount = earnedBadges.length;
  const totalCount = BADGES.length;
  const percentage = totalCount > 0 ? Math.round((earnedCount / totalCount) * 100) : 0;
  
  return (
    <div className="space-y-6">
      {/* Badge Statistics Header */}
      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <Award className="text-yellow-500" size={28} />
              Achievement Badges
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Track your progress and unlock achievements
            </p>
          </div>
          <div className="text-center bg-white/50 dark:bg-gray-800/50 rounded-lg px-4 py-2">
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{earnedCount}</div>
            <div className="text-xs text-gray-500">of {totalCount} unlocked</div>
          </div>
        </div>
        
        {/* Overall Progress Bar */}
        <div>
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300 mb-2">
            <span>Overall Progress</span>
            <span>{percentage}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>
      
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(categories).map(([key, cat]) => {
          const Icon = cat.icon;
          return (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 capitalize ${
                selectedCategory === key
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              <Icon size={18} className={selectedCategory === key ? 'text-white' : cat.color} />
              {cat.name}
            </button>
          );
        })}
      </div>
      
      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBadges.map((badge) => {
          const isEarned = earnedBadges.some(b => b.id === badge.id);
          const progress = getProgressForBadge(badge);
          const BadgeIcon = getBadgeIcon(badge.icon);
          
          return (
            <div
              key={badge.id}
              className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 transition-all duration-300 transform hover:scale-105 ${
                isEarned 
                  ? 'border-2 border-yellow-400 dark:border-yellow-500 shadow-lg' 
                  : 'opacity-80 hover:opacity-100 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {/* Earned Badge Indicator */}
              {isEarned && (
                <div className="absolute -top-2 -right-2">
                  <div className="bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full p-1.5 shadow-lg animate-bounce">
                    <Sparkles size={14} className="text-white" />
                  </div>
                </div>
              )}
              
              <div className="flex items-start gap-4">
                {/* Badge Icon */}
                <div className={`relative ${isEarned ? 'animate-pulse' : ''}`}>
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                    isEarned 
                      ? 'bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg' 
                      : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    {isEarned ? (
                      <BadgeIcon className="w-8 h-8 text-white" />
                    ) : (
                      <div className="relative">
                        <BadgeIcon className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                        <Lock size={16} className="absolute -bottom-1 -right-1 text-gray-500" />
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                    {badge.name}
                    {!isEarned && <Lock size={12} className="text-gray-400" />}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {badge.description}
                  </p>
                  
                  {/* Progress Bar for unearned badges */}
                  {!isEarned && progress < 100 && (
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Progress</span>
                        <span className="font-semibold text-green-600 dark:text-green-400">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-2">
                        {getRequirementText(badge)}
                      </p>
                    </div>
                  )}
                  
                  {/* Show requirement for earned badges too */}
                  {isEarned && (
                    <div className="mt-2">
                      <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Award size={12} /> Unlocked!
                      </span>
                      <p className="text-xs text-gray-400 mt-1">
                        {getRequirementText(badge)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Empty State */}
      {filteredBadges.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <Award size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No badges in this category</h3>
          <p className="text-gray-500 dark:text-gray-400">Keep building habits to unlock more achievements!</p>
        </div>
      )}
      
      {/* Motivation Section */}
      {earnedCount > 0 && earnedCount < totalCount && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 text-center">
          <p className="text-gray-700 dark:text-gray-300">
            🎯 You've earned {earnedCount} out of {totalCount} badges! 
            Keep going to unlock the rest!
          </p>
        </div>
      )}
      
      {earnedCount === totalCount && totalCount > 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-4 text-center">
          <div className="text-2xl mb-2">🏆</div>
          <p className="text-gray-700 dark:text-gray-300 font-semibold">
            Amazing! You've unlocked every badge! You're a true habit master!
          </p>
        </div>
      )}
    </div>
  );
};

export default EnhancedBadges;
