import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useTaskStore = create(
  persist(
    (set, get) => ({
      tasks: [],
      
      addTask: (task) => {
        const newTask = {
          id: Date.now(),
          title: task.title,
          description: task.description,
          priority: task.priority,
          category: task.category,
          completed: false,
          createdAt: new Date().toISOString(),
          dueDate: task.dueDate || null,
        };
        set((state) => ({
          tasks: [newTask, ...state.tasks],
        }));
      },
      
      deleteTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId),
        }));
      },
      
      toggleTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? { ...task, completed: !task.completed }
              : task
          ),
        }));
      },
      
      updateTask: (taskId, updatedTask) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, ...updatedTask } : task
          ),
        }));
      },
    }),
    {
      name: 'task-storage',
    }
  )
);

export default useTaskStore;
