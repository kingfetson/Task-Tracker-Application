import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { format } from 'date-fns';

const useHabitStore = create(
  persist(
    (set, get) => ({
      habits: [],
      userStats: {
        totalCompletions: 0,
        currentStreak: 0,
        longestStreak: 0,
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
          streak: 0,
          longestStreak: 0,
          archived: false,
        };
        set((state) => ({
          habits: [newHabit, ...state.habits],
        }));
        get().updateUserStats();
      },

      // Toggle habit completion for a specific date
      toggleCompletion: (habitId, date = new Date()) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id === habitId) {
              const isCompleted = habit.completions.includes(dateStr);
              const newCompletions = isCompleted
                ? habit.completions.filter(d => d !== dateStr)
                : [...habit.completions, dateStr];
              
              const streak = get().calculateStreak(newCompletions, habit.frequency);
              
              return {
                ...habit,
                completions: newCompletions,
                streak: streak,
                longestStreak: Math.max(streak, habit.longestStreak),
              };
            }
            return habit;
          }),
        }));
        get().updateUserStats();
      },

      // Calculate streak based on completions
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

      // Update user statistics and badges
      updateUserStats: () => {
        const habits = get().habits;
        let totalCompletions = 0;
        let currentStreak = 0;
        let longestStreak = 0;
        
        habits.forEach(habit => {
          totalCompletions += habit.completions.length;
          currentStreak = Math.max(currentStreak, habit.streak);
          longestStreak = Math.max(longestStreak, habit.longestStreak);
        });
        
        const badges = get().checkBadges(totalCompletions, currentStreak, longestStreak, habits.length);
        
        set({ userStats: { totalCompletions, currentStreak, longestStreak, badges } });
      },

      // Check and award badges based on achievements
      checkBadges: (totalCompletions, currentStreak, longestStreak, totalHabits) => {
        const badges = [];
        
        if (currentStreak >= 7) badges.push({ id: '7-day-streak', name: '7 Day Streak', icon: '🔥', earned: true });
        if (currentStreak >= 30) badges.push({ id: '30-day-streak', name: '30 Day Streak', icon: '⚡', earned: true });
        if (longestStreak >= 100) badges.push({ id: '100-day-streak', name: '100 Day Champion', icon: '🏆', earned: true });
        if (totalCompletions >= 100) badges.push({ id: '100-completions', name: '100 Completions', icon: '🎯', earned: true });
        if (totalCompletions >= 500) badges.push({ id: '500-completions', name: '500 Completions', icon: '💪', earned: true });
        if (totalCompletions >= 1000) badges.push({ id: '1000-completions', name: '1000 Completions', icon: '👑', earned: true });
        if (totalHabits >= 5) badges.push({ id: '5-habits', name: '5 Habits', icon: '🌟', earned: true });
        if (totalHabits >= 10) badges.push({ id: '10-habits', name: '10 Habits', icon: '🎖️', earned: true });
        
        return badges;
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
            badges: [] 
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
