import React from 'react';
import useTaskStore from '../store/taskStore';

const TaskStats = () => {
  // Subscribe to individual state pieces to avoid unnecessary re-renders
  const tasks = useTaskStore((state) => state.tasks);
  
  // Calculate stats directly from tasks to avoid infinite loops
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter(t => t.priority === 'high' && !t.completed).length;

  const statCards = [
    { title: 'Total Tasks', value: total, color: 'bg-blue-500', icon: '📋' },
    { title: 'Completed', value: completed, color: 'bg-green-500', icon: '✅' },
    { title: 'Pending', value: pending, color: 'bg-yellow-500', icon: '⏳' },
    { title: 'High Priority', value: highPriority, color: 'bg-red-500', icon: '⚠️' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {statCards.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
            </div>
            <div className={`${stat.color} text-white rounded-full w-12 h-12 flex items-center justify-center text-xl`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskStats;
