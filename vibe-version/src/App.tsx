import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { Check, Circle } from 'lucide-react';
import type { Task, FilterType } from './types';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const handleAddTask = (e?: FormEvent) => {
    if (e) e.preventDefault();
    const trimmedTitle = inputValue.trim();
    if (!trimmedTitle) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInputValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTask();
    }
  };

  const toggleTaskComplete = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const remainingCount = tasks.filter((task) => !task.completed).length;

  return (
    <div
      id="app-container"
      className="min-h-screen bg-stone-100 text-stone-900 flex items-center justify-center p-4 sm:p-6 md:p-10 font-sans"
    >
      <div
        id="task-manager-card"
        className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-stone-200/80 overflow-hidden"
      >
        {/* Header */}
        <header
          id="app-header"
          className="px-6 pt-7 pb-5 border-b border-stone-100"
        >
          <h1
            id="app-title"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-800"
          >
            Task Manager
          </h1>
        </header>

        <div className="p-6 space-y-6">
          {/* Input Area */}
          <form
            id="task-form"
            onSubmit={handleAddTask}
            className="flex gap-2.5 items-center"
          >
            <input
              id="task-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-stone-400 transition-all text-sm sm:text-base"
              autoFocus
            />
            <button
              id="add-task-button"
              type="submit"
              className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 active:bg-black text-white font-medium text-sm sm:text-base rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              disabled={!inputValue.trim()}
            >
              Add
            </button>
          </form>

          {/* Filter Controls */}
          <div
            id="filter-controls"
            className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl"
          >
            <button
              id="filter-all-button"
              type="button"
              onClick={() => setFilter('all')}
              className={`flex-1 py-1.5 px-3 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              All
            </button>
            <button
              id="filter-active-button"
              type="button"
              onClick={() => setFilter('active')}
              className={`flex-1 py-1.5 px-3 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                filter === 'active'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Active
            </button>
            <button
              id="filter-completed-button"
              type="button"
              onClick={() => setFilter('completed')}
              className={`flex-1 py-1.5 px-3 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                filter === 'completed'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Completed
            </button>
          </div>

          {/* Task List */}
          <div id="task-list-container" className="min-h-[140px]">
            {filteredTasks.length === 0 ? (
              <div
                id="empty-tasks-message"
                className="py-10 text-center text-sm text-stone-400 select-none"
              >
                {tasks.length === 0
                  ? 'No tasks yet. Add one above!'
                  : filter === 'active'
                  ? 'No active tasks'
                  : 'No completed tasks'}
              </div>
            ) : (
              <ul id="task-list" className="space-y-2">
                {filteredTasks.map((task) => {
                  return (
                    <li key={task.id}>
                      <button
                        id={`task-item-${task.id}`}
                        type="button"
                        onClick={() => toggleTaskComplete(task.id)}
                        className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                          task.completed
                            ? 'bg-stone-50/60 border-stone-200/60 text-stone-400'
                            : 'bg-white border-stone-200/80 text-stone-800 hover:border-stone-300 hover:bg-stone-50/30'
                        }`}
                      >
                        <span
                          className={`flex items-center justify-center w-5 h-5 rounded-full border shrink-0 transition-colors ${
                            task.completed
                              ? 'bg-stone-900 border-stone-900 text-white'
                              : 'border-stone-300 text-transparent hover:border-stone-400'
                          }`}
                        >
                          {task.completed ? (
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          ) : (
                            <Circle className="w-3 h-3 opacity-0" />
                          )}
                        </span>
                        <span
                          className={`flex-1 text-sm sm:text-base leading-snug break-words ${
                            task.completed
                              ? 'line-through text-stone-400 font-normal'
                              : 'font-medium text-stone-800'
                          }`}
                        >
                          {task.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Task Count */}
          <footer
            id="task-footer"
            className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs sm:text-sm text-stone-500"
          >
            <p id="task-count">
              {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} remaining
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
