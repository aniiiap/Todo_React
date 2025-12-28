# Todo List App

A simple and elegant To-Do List application built with React functional components.

## Features

### Mandatory Features
- ✅ **Add Task**: Add new tasks with input validation (empty tasks are not allowed)
- ✅ **Display Task List**: View all tasks with their status (Pending/Completed)
- ✅ **Mark as Completed**: Toggle task completion status with visual distinction (strike-through)
- ✅ **Edit Task**: Edit existing tasks inline
- ✅ **Delete Task**: Remove tasks from the list

### Optional Enhancements (Bonus)
- ✅ **localStorage Persistence**: Tasks are automatically saved to and loaded from browser localStorage
- ✅ **Filter Tasks**: Filter tasks by All / Completed / Pending
- ✅ **Modern Styling**: Beautiful, responsive CSS design with gradient backgrounds and smooth animations

## Technical Stack

- **React 18** with Functional Components
- **useState** for state management (no external state libraries)
- **Vite** as the build tool
- **CSS** for styling (no external CSS frameworks)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Add a Task**: Type a task in the input field and click "Add Task" or press Enter
2. **Mark as Completed**: Click the checkbox next to a task
3. **Edit a Task**: Click the "Edit" button, modify the text, and click "Save" or press Enter
4. **Delete a Task**: Click the "Delete" button
5. **Filter Tasks**: Use the filter buttons (All/Pending/Completed) to view specific tasks

## Project Structure

```
todo-react/
├── src/
│   ├── App.jsx          # Main Todo component
│   ├── App.css          # Component styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## Features in Detail

### State Management
- Uses React's `useState` hook for all state management
- No external state management libraries (Redux, Zustand, etc.)

### Data Persistence
- Tasks are automatically saved to `localStorage`
- Tasks are restored when the page is refreshed

### User Experience
- Responsive design that works on mobile and desktop
- Smooth animations and transitions
- Visual feedback for all interactions
- Keyboard shortcuts (Enter to add/save, Escape to cancel edit)

