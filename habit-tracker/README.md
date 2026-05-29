# 🌱 Habit Tracker

A modern, feature-rich habit tracking application built with React.js, Zustand, and Tailwind CSS. Build better habits, track your progress, and unlock achievements along the way.

![Habit Tracker Demo](https://via.placeholder.com/800x400?text=Habit+Tracker+Demo)

## ✨ Features

### Core Features
- ✅ **Habit Management** - Create, edit, delete, and archive habits
- 📊 **Progress Tracking** - Visual progress bars and completion rates
- 🔥 **Streak System** - Track current and longest streaks
- 📅 **Multiple Frequencies** - Daily, weekly, or monthly habits
- 🎯 **Smart Categories** - Health, Learning, Productivity, Wellness, Social, Finance, Fitness, Meditation, Sleep, Morning Routine
- ⏰ **Reminders** - Set time-based reminders for habits
- 💾 **Local Storage** - Automatic saving, data persists between sessions

### Gamification
- 🏆 **Achievement Badges** - 14+ unique badges to unlock
- 📈 **Progress Tracking** - Track your progress toward each badge
- 🎨 **Badge Categories** - Beginner, Intermediate, Advanced, Elite
- 🔓 **Unlock System** - Clear requirements for each badge

### Analytics & Visualization
- 📊 **Statistics Dashboard** - Track completions, streaks, and trends
- 📈 **Weekly Activity Chart** - Visual representation of your progress
- 🗺️ **Activity Heatmap** - 90-day calendar view of your habits
- 📉 **Category Breakdown** - See completions by category

### User Experience
- 🌓 **Dark/Light Mode** - Eye-friendly themes with smooth transitions
- ⌨️ **Keyboard Shortcuts** - Power user shortcuts (Ctrl+N, Ctrl+D, ?)
- 📱 **Responsive Design** - Works perfectly on all devices
- 🔔 **Toast Notifications** - Real-time feedback for all actions
- 💾 **Export/Import** - Backup and restore your habit data
- 🎨 **3D Animated Logo** - Interactive header with animations
- ✨ **Smooth Animations** - Beautiful transitions and hover effects

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/habit-tracker.git
cd habit-tracker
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

### Creating a Habit
1. Click the "Add New Habit" button
2. Fill in habit details:
   - Name (required)
   - Description (optional)
   - Category (10+ options with icons)
   - Frequency (Daily/Weekly/Monthly)
   - Reminder time (optional)
3. Click "Create Habit" to save

### Tracking Habits
- **Complete a habit**: Click the "Mark as Complete" button on any habit card
- **View streaks**: See your current and longest streaks on each card
- **Track progress**: Progress bars show completion rates
- **Edit habit**: Click the ⋮ menu and select "Edit"
- **Archive habit**: Move habits you want to pause
- **Delete habit**: Remove habits permanently

### Viewing Statistics
- Click the "Statistics" tab to see:
  - Weekly activity chart
  - Category breakdown
  - Total completions
  - Current and longest streaks
  - Active habits count

### Unlocking Badges
- Click the "Badges" tab to view:
  - All available badges with requirements
  - Your progress toward each badge
  - Earned badges with special animations
  - Filter badges by difficulty level

### Keyboard Shortcuts
- `Ctrl/Cmd + N` - Create a new habit
- `Ctrl/Cmd + D` - Toggle dark mode
- `?` - Show help menu

### Data Management
- **Export**: Click the download icon in the top-right to export your data
- **Import**: Click the upload icon to restore from a backup
- All data is automatically saved to your browser's local storage

## 🛠️ Tech Stack

- **React 18** - UI library with Hooks
- **Zustand** - State management with persistence
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Lucide React** - Beautiful icons
- **date-fns** - Date manipulation
- **react-hot-toast** - Toast notifications
- **Vite** - Build tool

## 📁 Project Structure

```
habit-tracker/
├── src/
│   ├── components/
│   │   ├── AnimatedHabitHeader.jsx
│   │   ├── ConfirmationModal.jsx
│   │   ├── EnhancedBadges.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── HabitCard.jsx
│   │   ├── HabitForm.jsx
│   │   ├── HeatmapCalendar.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── StatisticsDashboard.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── hooks/
│   │   └── useKeyboardShortcuts.js
│   ├── store/
│   │   └── habitStore.js
│   ├── utils/
│   │   └── dataManager.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

## 🏆 Available Badges

| Badge | Requirement | Category |
|-------|-------------|----------|
| 🌱 First Step | Create first habit | Beginner |
| 📦 Habit Collector | Create 5 habits | Beginner |
| ✅ Getting Started | First check-in | Beginner |
| 🔥 Week Warrior | 7-day streak | Intermediate |
| ⭐ Perfect Week | Complete all habits for 7 days | Intermediate |
| 🎨 Diverse | 4 different categories | Intermediate |
| 🌅 Early Bird | 10 early completions | Intermediate |
| 🦉 Night Owl | 10 night completions | Intermediate |
| 🏆 Habit Master | Create 10 habits | Advanced |
| 💯 Century Club | 100 completions | Advanced |
| ⚡ Month Master | 30-day streak | Advanced |
| 💪 Dedication | 500 completions | Elite |
| 👑 Legendary | 1000 completions | Elite |
| 🏅 Streak Legend | 100-day streak | Elite |

## 🎨 Customization

### Adding New Categories
Edit `src/components/HabitForm.jsx` and add to the `categories` array:

```javascript
{ id: 'new-category', name: 'Category Name', icon: IconComponent, color: 'text-color', bg: 'bg-color' }
```

### Modifying Badges
Edit the `BADGES` array in `src/store/habitStore.js`:

```javascript
{ 
  id: 'badge-id', 
  name: 'Badge Name', 
  description: 'Description',
  icon: '🎯', 
  requirement: (stats) => stats.value >= target,
  category: 'beginner'
}
```

### Color Schemes
Update `tailwind.config.js` to modify the theme colors:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#10b981',
      secondary: '#059669',
    }
  }
}
```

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

- Icons by [Lucide](https://lucide.dev/)
- UI inspiration from modern habit tracking apps
- Built with React and Tailwind CSS

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - email@example.com

Project Link: [https://github.com/yourusername/habit-tracker](https://github.com/yourusername/habit-tracker)

## 🎯 Roadmap

- [ ] Push notifications for reminders
- [ ] Social features (share streaks, compete with friends)
- [ ] Widget support for mobile
- [ ] PDF export of progress reports
- [ ] Custom habit colors
- [ ] Habit templates library
- [ ] Data sync across devices
- [ ] Voice check-ins
- [ ] Habit journal/notes
- [ ] Community challenges

---

**Made with ❤️ by kingfestus**

*Start building better habits today! 🌱*
