import React, { useState } from 'react'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')

  const addTask = () => {
    const trimmed = title.trim()
    if (!trimmed) return
    const newTask = { id: Date.now(), title: trimmed, completed: false }
    setTasks(prev => [newTask, ...prev])
    setTitle('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const remaining = tasks.filter(t => !t.completed).length

  return (
    <div className="container">
      <header>
        <h1>Task Manager</h1>
      </header>

      <div className="input-row">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Enter task title"
          aria-label="Task title"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="filters">
        <button className={filter==='all'? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter==='active'? 'active' : ''} onClick={() => setFilter('active')}>Active</button>
        <button className={filter==='completed'? 'active' : ''} onClick={() => setFilter('completed')}>Completed</button>
      </div>

      <ul className="task-list">
        {filtered.map(task => (
          <li
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={task.completed ? 'completed' : ''}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') toggleTask(task.id) }}
          >
            {task.title}
          </li>
        ))}
        {filtered.length === 0 && <li className="empty">No tasks</li>}
      </ul>

      <footer>
        <div className="count">{remaining} tasks remaining</div>
      </footer>
    </div>
  )
}
