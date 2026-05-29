import { useState, useEffect } from 'react';
import { format, subDays, eachDayOfInterval, startOfWeek, endOfWeek } from 'date-fns';
import useHabitStore from '../store/habitStore';

const HeatmapCalendar = () => {
  const habits = useHabitStore((state) => state.habits);
  const [heatmapData, setHeatmapData] = useState([]);
  
  useEffect(() => {
    // Generate last 90 days of data
    const endDate = new Date();
    const startDate = subDays(endDate, 90);
    const dateRange = eachDayOfInterval({ start: startDate, end: endDate });
    
    const data = dateRange.map(date => {
      const dateStr = format(date, 'yyyy-MM-dd');
      const completions = habits.filter(habit => 
        habit.completions.includes(dateStr) && !habit.archived
      );
      const intensity = Math.min(completions.length, 4); // 0-4 intensity level
      
      return {
        date,
        dateStr,
        count: completions.length,
        intensity,
      };
    });
    
    setHeatmapData(data);
  }, [habits]);
  
  const getColor = (intensity) => {
    const colors = [
      'bg-gray-100',      // 0
      'bg-green-200',     // 1
      'bg-green-300',     // 2
      'bg-green-400',     // 3
      'bg-green-500',     // 4+
    ];
    return colors[intensity] || colors[4];
  };
  
  // Group by weeks
  const weeks = [];
  for (let i = 0; i < heatmapData.length; i += 7) {
    weeks.push(heatmapData.slice(i, i + 7));
  }
  
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  return (
    <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Activity Heatmap (Last 90 Days)</h3>
      <div className="inline-block min-w-full">
        <div className="flex">
          {/* Weekday labels */}
          <div className="mr-2">
            {weekdays.map(day => (
              <div key={day} className="h-4 text-xs text-gray-400 mb-1">
                {day}
              </div>
            ))}
          </div>
          
          {/* Heatmap grid */}
          <div className="flex gap-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((day, dayIndex) => (
                  day && (
                    <div
                      key={day.dateStr}
                      className={`w-4 h-4 rounded-sm ${getColor(day.intensity)} cursor-pointer transition-all hover:scale-110 hover:shadow-md`}
                      title={`${format(day.date, 'MMM d, yyyy')}: ${day.count} habit(s) completed`}
                    />
                  )
                ))}
              </div>
            ))}
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-4 flex items-center gap-2 justify-end">
          <span className="text-xs text-gray-500">Less</span>
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} className={`w-4 h-4 rounded-sm ${getColor(i)}`} />
          ))}
          <span className="text-xs text-gray-500">More</span>
        </div>
      </div>
    </div>
  );
};

export default HeatmapCalendar;