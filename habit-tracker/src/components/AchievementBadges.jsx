import { Trophy, Award, Star, Flame, Zap, Target, Crown, Medal } from 'lucide-react';
import useHabitStore from '../store/habitStore';

const badgeIcons = {
  '🔥': Flame,
  '⚡': Zap,
  '🏆': Trophy,
  '🎯': Target,
  '💪': Award,
  '👑': Crown,
  '🌟': Star,
  '🎖️': Medal,
};

const AchievementBadges = () => {
  const badges = useHabitStore((state) => state.userStats.badges);
  
  if (badges.length === 0) return null;
  
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="text-yellow-500" size={24} />
        <h3 className="text-lg font-bold text-gray-800">Achievement Badges</h3>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {badges.map((badge) => {
          const IconComponent = badgeIcons[badge.icon] || Star;
          return (
            <div
              key={badge.id}
              className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-3 text-center border border-yellow-200 animate-pulse-slow"
            >
              <div className="text-3xl mb-1">{badge.icon}</div>
              <div className="font-semibold text-sm text-gray-800">{badge.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementBadges;