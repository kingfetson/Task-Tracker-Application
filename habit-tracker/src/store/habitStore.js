
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { format } from 'date-fns';

// Badge definitions with requirements
export const BADGES = [
  { 
    id: 'first-habit', 
    name: 'First Step', 
    description: 'Create your first habit',
    icon: '🌱', 
    requirement: (stats) => stats.totalHabits >= 1,
    category: 'beginner'
  },
  { 
    id: 'habit-collector', 
    name: 'Habit Collector', 
    description: 'Create 5 habits',
    icon: '📦', 
    requirement: (stats) => stats.totalHabits >= 5,
    category: 'beginner'
  },
  { 
    id: 'habit-master', 
    name: 'Habit Master', 
    description: 'Create 10 habits',
    icon: '🏆', 
    requirement: (stats) => stats.totalHabits >= 10,
    category: 'advanced'
  },
  { 
    id: 'first-checkin', 
    name: 'Getting Started', 
    description: 'Complete your first habit check-in',
    icon: '✅', 
    requirement: (stats) => stats.totalCompletions >= 1,
    category: 'beginner'
  },
  { 
    id: 'century-club', 
    name: 'Century Club', 
    description: 'Complete 100 habit check-ins',
    icon: '💯', 
    requirement: (stats) => stats.totalCompletions >= 100,
    category: 'advanced'
  },
  { 
    id: 'dedication', 
    name: 'Dedication', 
    description: 'Complete 500 habit check-ins',
    icon: '💪', 
    requirement: (stats) => stats.totalCompletions >= 500,
    category: 'elite'
  },
  { 
    id: 'legendary', 
    name: 'Legendary', 
    description: 'Complete 1000 habit check-ins',
    icon: '👑', 
    requirement: (stats) => stats.totalCompletions >= 1000,
    category: 'elite'
  },
  { 
    id: 'week-warrior', 
    name: 'Week Warrior', 
    description: 'Maintain a 7-day streak',
    icon: '🔥', 
    requirement: (stats) => stats.currentStreak >= 7,
    category: 'intermediate'
  },
  { 
    id: 'month-master', 
    name: 'Month Master', 
    description: 'Maintain a 30-day streak',
    icon: '⚡', 
    requirement: (stats) => stats.currentStreak >= 30,
    category: 'advanced'
  },
  { 
    id: 'streak-legend', 
    name: 'Streak Legend', 
    description: 'Achieve a 100-day streak',
    icon: '🏅', 
    requirement: (stats) => stats.longestStreak >= 100,
    category: 'elite'
  },
  { 
    id: 'perfect-week', 
    name: 'Perfect Week', 
    description: 'Complete all habits for 7 days in a row',
    icon: '⭐', 
    requirement: (stats) => stats.perfectWeeks >= 1,
    category: 'intermediate'
  },
  { 
    id: 'diverse', 
    name: 'Diverse', 
    description: 'Create habits in 4 different categories',
    icon: '🎨', 
    requirement: (stats) => stats.uniqueCategories >= 4,
    category: 'intermediate'
  },
  { 
    id: 'early-bird', 
    name: 'Early Bird', 
    description: 'Complete 10 habits before 9 AM',
    icon: '🌅', 
    requirement: (stats) => stats.earlyCompletions >= 10,
    category: 'intermediate'
  },
  { 
    id: 'night-owl', 
    name: 'Night Owl', 
    description: 'Complete 10 habits after 9 PM',
    icon: '🦉', 
    requirement: (stats) => stats.nightCompletions >= 10,
    category: 'intermediate'
  }
];

const useHabitStore = create(
  persist(
    (set, get) => ({
      habits: [],
      userStats: {
        totalCompletions: 0,
        currentStreak: 0,
        longestStreak: 0,
        perfectWeeks: 0,
        uniqueCategories: 0,
        earlyCompletions: 0,
        nightCompletions: 0,
        totalHabits: 0,
        badges: [],
      },

      // Add a new habit
      addHabit: (habit) => {
        const newHabit = {
          id: Date.now(),
          name: habit.name,
          description: habit.description || '',
          category: habit.category,
          frequency: habit.frequency,
          goal: habit.goal || 1,
          reminder: habit.reminder || null,
          createdAt: new Date().toISOString(),
          completions: [],
          completionTimes: [], // Track time of completion for early/night badges
          streak: 0,
          longestStreak: 0,
          archived: false,
        };
        set((state) => ({
          habits: [newHabit, ...state.habits],
        }));
        get().updateUserStats();
      },

      // Toggle habit completion
      toggleCompletion: (habitId, date = new Date()) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        const hour = date.getHours();
        
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id === habitId) {
              const isCompleted = habit.completions.includes(dateStr);
              let newCompletions = [...habit.completions];
              let newCompletionTimes = [...(habit.completionTimes || [])];
              
              if (isCompleted) {
                newCompletions = habit.completions.filter(d => d !== dateStr);
                newCompletionTimes = (habit.completionTimes || []).filter(t => !t.date.includes(dateStr));
              } else {
                newCompletions = [...habit.completions, dateStr];
                newCompletionTimes = [...(habit.completionTimes || []), { date: dateStr, hour }];
              }
              
              const streak = get().calculateStreak(newCompletions, habit.frequency);
              
              return {
                ...habit,
                completions: newCompletions,
                completionTimes: newCompletionTimes,
                streak: streak,
                longestStreak: Math.max(streak, habit.longestStreak),
              };
            }
            return habit;
          }),
        }));
        get().updateUserStats();
      },

      // Calculate streak
      calculateStreak: (completions, frequency) => {
        if (completions.length === 0) return 0;
        
        const sortedDates = [...completions].sort();
        let streak = 1;
        let currentDate = new Date(sortedDates[sortedDates.length - 1]);
        
        for (let i = sortedDates.length - 2; i >= 0; i--) {
          const prevDate = new Date(sortedDates[i]);
          const diffDays = Math.floor((currentDate - prevDate) / (1000 * 60 * 60 * 24));
          
          if (frequency === 'daily' && diffDays === 1) {
            streak++;
            currentDate = prevDate;
          } else if (frequency === 'weekly' && diffDays <= 7) {
            streak++;
            currentDate = prevDate;
          } else if (frequency === 'monthly' && diffDays <= 30) {
            streak++;
            currentDate = prevDate;
          } else {
            break;
          }
        }
        return streak;
      },

      // Update user statistics
      updateUserStats: () => {
        const habits = get().habits;
        let totalCompletions = 0;
        let currentStreak = 0;
        let longestStreak = 0;
        let earlyCompletions = 0;
        let nightCompletions = 0;
        const categories = new Set();
        
        habits.forEach(habit => {
          totalCompletions += habit.completions.length;
          currentStreak = Math.max(currentStreak, habit.streak);
          longestStreak = Math.max(longestStreak, habit.longestStreak);
          categories.add(habit.category);
          
          // Count early and night completions
          (habit.completionTimes || []).forEach(time => {
            if (time.hour < 9) earlyCompletions++;
            if (time.hour >= 21) nightCompletions++;
          });
        });
        
        // Calculate perfect weeks (simplified)
        const perfectWeeks = Math.floor(totalCompletions / 7);
        
        const stats = {
          totalCompletions,
          currentStreak,
          longestStreak,
          perfectWeeks,
          uniqueCategories: categories.size,
          earlyCompletions,
          nightCompletions,
          totalHabits: habits.filter(h => !h.archived).length,
        };
        
        const badges = get().checkBadges(stats);
        
        set({ userStats: { ...stats, badges } });
      },

      // Check and award badges
      checkBadges: (stats) => {
        const earnedBadges = [];
        
        BADGES.forEach(badge => {
          if (badge.requirement(stats)) {
            earnedBadges.push({
              ...badge,
              earned: true,
              earnedAt: new Date().toISOString(),
            });
          }
        });
        
        return earnedBadges;
      },

      // Get badge progress
      getBadgeProgress: () => {
        const stats = get().userStats;
        return BADGES.map(badge => ({
          ...badge,
          earned: stats.badges.some(b => b.id === badge.id),
          progress: badge.requirement(stats) ? 100 : get().calculateProgress(badge, stats),
        }));
      },

      // Calculate progress for unearned badges
      calculateProgress: (badge, stats) => {
        // This is a simplified version - you can add more specific progress calculations
        if (badge.id === 'first-habit') return stats.totalHabits >= 1 ? 100 : (stats.totalHabits / 1) * 100;
        if (badge.id === 'habit-collector') return Math.min(100, (stats.totalHabits / 5) * 100);
        if (badge.id === 'habit-master') return Math.min(100, (stats.totalHabits / 10) * 100);
        if (badge.id === 'first-checkin') return Math.min(100, (stats.totalCompletions / 1) * 100);
        if (badge.id === 'century-club') return Math.min(100, (stats.totalCompletions / 100) * 100);
        if (badge.id === 'dedication') return Math.min(100, (stats.totalCompletions / 500) * 100);
        if (badge.id === 'legendary') return Math.min(100, (stats.totalCompletions / 1000) * 100);
        if (badge.id === 'week-warrior') return Math.min(100, (stats.currentStreak / 7) * 100);
        if (badge.id === 'month-master') return Math.min(100, (stats.currentStreak / 30) * 100);
        if (badge.id === 'streak-legend') return Math.min(100, (stats.longestStreak / 100) * 100);
        if (badge.id === 'perfect-week') return Math.min(100, (stats.perfectWeeks / 1) * 100);
        if (badge.id === 'diverse') return Math.min(100, (stats.uniqueCategories / 4) * 100);
        if (badge.id === 'early-bird') return Math.min(100, (stats.earlyCompletions / 10) * 100);
        if (badge.id === 'night-owl') return Math.min(100, (stats.nightCompletions / 10) * 100);
        return 0;
      },

      // Delete a habit
      deleteHabit: (habitId) => {
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== habitId),
        }));
        get().updateUserStats();
      },

      // Archive a habit
      archiveHabit: (habitId) => {
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === habitId ? { ...habit, archived: !habit.archived } : habit
          ),
        }));
        get().updateUserStats();
      },

      // Clear all habits
      clearHabits: () => {
        set({ 
          habits: [], 
          userStats: { 
            totalCompletions: 0,
            currentStreak: 0,
            longestStreak: 0,
            perfectWeeks: 0,
            uniqueCategories: 0,
            earlyCompletions: 0,
            nightCompletions: 0,
            totalHabits: 0,
            badges: [],
          } 
        });
      },

      // Get completions for a specific date range
      getCompletionsForDateRange: (startDate, endDate) => {
        const habits = get().habits;
        const days = [];
        let currentDate = new Date(startDate);
        
        while (currentDate <= endDate) {
          const dateStr = format(currentDate, 'yyyy-MM-dd');
          const completions = habits.filter(habit => 
            habit.completions.includes(dateStr) && !habit.archived
          );
          days.push({ 
            date: new Date(currentDate), 
            count: completions.length, 
            completions 
          });
          currentDate.setDate(currentDate.getDate() + 1);
        }
        
        return days;
      },
    }),
    {
      name: 'habit-storage',
    }
  )
);

export default useHabitStore;
