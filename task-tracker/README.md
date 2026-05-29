
# 📝 Task Tracker Application

A modern, feature-rich task management application built with React.js, Zustand, and Tailwind CSS. Stay organized and boost your productivity with an intuitive interface and powerful features.

![Task Tracker Demo](https://via.placeholder.com/800x400?text=Task+Tracker+Demo)

## ✨ Features

### Core Features
- ✅ **Complete Task Management** - Create, read, update, and delete tasks
- 🎯 **Priority Levels** - Low, Medium, High priority tracking
- 📁 **Category Organization** - Personal, Work, Shopping, Health categories
- 📅 **Due Dates** - Set and track deadlines
- 💾 **Local Storage** - Automatic saving, data persists between sessions

### Advanced Features
- 🌓 **Dark/Light Mode** - Eye-friendly themes with smooth transitions
- 🔍 **Smart Search** - Debounced search across titles and descriptions
- 📊 **Progress Dashboard** - Visual progress tracking and analytics
- 🎨 **Priority Breakdown** - See pending tasks by priority level
- 💾 **Backup System** - Export/Import tasks as JSON files
- 🔔 **Toast Notifications** - Real-time feedback for all actions
- ⌨️ **Keyboard Shortcuts** - Power user shortcuts for efficiency
- 📱 **Responsive Design** - Works perfectly on all devices

### User Experience
- Smooth animations and transitions
- Hover effects and visual feedback
- Loading skeletons for better UX
- Error boundary for graceful failure handling
- Keyboard accessible

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/task-tracker.git
cd task-tracker
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🎮 Usage Guide

### Creating a Task
1. Click the "Add New Task" button
2. Fill in task details (title, description, priority, category, due date)
3. Click "Create Task" to save

### Managing Tasks
- **Complete a task**: Click the checkbox next to any task
- **Edit a task**: Click the ✏️ edit button on any task card
- **Delete a task**: Click the 🗑️ delete button and confirm

### Filtering & Sorting
- Filter by status (All/Completed/Pending)
- Filter by priority (All/Low/Medium/High)
- Filter by category (All/Personal/Work/Shopping/Health)
- Sort by date created, due date, or priority

### Search
- Use the search bar to find tasks by title or description
- Search is debounced for optimal performance

### Keyboard Shortcuts
- `Ctrl/Cmd + N` - Create a new task
- `Ctrl/Cmd + F` - Focus search bar
- `?` - Show keyboard shortcuts help

### Backup & Restore
- **Export**: Click "Export Tasks" to save your tasks as a JSON file
- **Import**: Click "Import Tasks" to restore from a previously exported file

### Theme Toggle
- Click the sun/moon icon in the top-right corner to switch between dark and light modes
- Theme preference is saved in local storage

## 🛠️ Tech Stack

- **React 18** - UI library
- **Zustand** - State management with persistence
- **Tailwind CSS** - Styling and responsive design
- **Vite** - Build tool and development server

## 📁 Project Structure

```
task-tracker/
├── src/
│   ├── components/
│   │   ├── AnimatedLogo.jsx
│   │   ├── ProgressDashboard.jsx
│   │   ├── TaskBackup.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskFilters.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskSearch.jsx
│   │   ├── TaskStats.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── Toast.jsx
│   ├── hooks/
│   │   └── useKeyboardShortcuts.js
│   ├── store/
│   │   └── taskStore.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Colors
The application uses a gradient color scheme. You can modify the colors in:
- `tailwind.config.js` - Update theme colors
- Component files - Update gradient classes

### Default Categories
Modify `src/components/TaskForm.jsx` to add/remove categories:
```jsx
<option value="custom">Custom Category</option>
```

### Priority Levels
Update priority options in `src/components/TaskForm.jsx` and color mappings in `TaskCard.jsx`

## 🔧 Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Icons provided by Heroicons
- Gradients inspired by Tailwind CSS
- Built with modern web technologies

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - email@example.com

Project Link: [https://github.com/yourusername/task-tracker](https://github.com/yourusername/task-tracker)

## 🎯 Roadmap

- [ ] Task sharing/export to PDF
- [ ] Recurring tasks
- [ ] Tags/labels system
- [ ] Calendar view
- [ ] Mobile app with React Native
- [ ] Cloud sync with backend
- [ ] Team collaboration features
- [ ] Time tracking
- [ ] File attachments
- [ ] Email reminders

---

Made with ❤️ by [Your Name]
