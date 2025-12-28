import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all') // 'all', 'completed', 'pending'
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Add a new task
  const addTask = () => {
    const trimmedValue = inputValue.trim()
    if (trimmedValue === '') {
      return
    }

    const newTask = {
      id: Date.now(),
      text: trimmedValue,
      completed: false,
    }

    setTasks([...tasks, newTask])
    setInputValue('')
  }

  // Handle Enter key press in input
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  // Toggle task completion status
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Start editing a task
  const startEdit = (task) => {
    setEditingId(task.id)
    setEditValue(task.text)
  }

  // Save edited task
  const saveEdit = () => {
    const trimmedValue = editValue.trim()
    if (trimmedValue === '') {
      cancelEdit()
      return
    }

    setTasks(
      tasks.map((task) =>
        task.id === editingId ? { ...task, text: trimmedValue } : task
      )
    )
    setEditingId(null)
    setEditValue('')
  }

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null)
    setEditValue('')
  }

  // Handle Enter key press in edit input
  const handleEditKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveEdit()
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  return (
    <div className="app">
      <div className="container">
        <h1>Todo List</h1>

        {/* Add Task Section */}
        <div className="add-task-section">
          <input
            type="text"
            className="task-input"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="add-button" onClick={addTask}>
            Add Task
          </button>
        </div>

        {/* Filter Section */}
        <div className="filter-section">
          <button
            className={`filter-button ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-button ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        {/* Task List */}
        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <p className="empty-message">
              {filter === 'all'
                ? 'No tasks yet. Add one above!'
                : filter === 'completed'
                ? 'No completed tasks.'
                : 'No pending tasks.'}
            </p>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                {editingId === task.id ? (
                  <div className="edit-section">
                    <input
                      type="text"
                      className="edit-input"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyPress={handleEditKeyPress}
                      onBlur={saveEdit}
                      autoFocus
                    />
                    <div className="edit-buttons">
                      <button className="save-button" onClick={saveEdit}>
                        Save
                      </button>
                      <button className="cancel-button" onClick={cancelEdit}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="task-content">
                      <input
                        type="checkbox"
                        className="task-checkbox"
                        checked={task.completed}
                        onChange={() => toggleComplete(task.id)}
                      />
                      <span className="task-text">{task.text}</span>
                      <span className="task-status">
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                    <div className="task-actions">
                      <button
                        className="edit-button"
                        onClick={() => startEdit(task)}
                        disabled={task.completed}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => deleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* Task Count */}
        <div className="task-count">
          <p>
            Total: {tasks.length} | Pending: {tasks.filter((t) => !t.completed).length} | Completed:{' '}
            {tasks.filter((t) => t.completed).length}
          </p>
        </div>
      </div>
    </div>
  )
}

export default App

