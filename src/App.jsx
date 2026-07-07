import { useState } from 'react'
import './App.css'

function App() {
  // The list of todos. Each todo is an object with an id, text, and a
  // completed flag. We start with an empty list.
  const [todos, setTodos] = useState([])
  // The current value of the input field. Controlled input pattern.
  const [input, setInput] = useState('')
  // Which tasks to show: 'all', 'active', or 'completed'.
  const [filter, setFilter] = useState('all')

  // Add a new todo from the input value.
  function addTodo(e) {
    e.preventDefault() // stop the form from reloading the page

    const text = input.trim()
    if (text === '') return // ignore empty submissions

    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    }

    // Add the new todo to the start of the list.
    setTodos([newTodo, ...todos])
    setInput('')
  }

  // Delete a todo by its id.
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  // Toggle the completed flag on a todo.
  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  // Remove every completed todo in one click.
  function clearCompleted() {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  // Derived values used in the UI.
  const remaining = todos.filter((todo) => !todo.completed).length
  const completed = todos.length - remaining

  // The list we actually render, depending on the active filter.
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="header-row">
            <div>
              <h1>React Todo List</h1>
              <p className="subtitle">
                {remaining > 0
                  ? `${remaining} task${remaining === 1 ? '' : 's'} left to do`
                  : todos.length > 0
                    ? 'All tasks complete. Nice work!'
                    : 'Add your first task below to get started.'}
              </p>
            </div>
            <span className="total-badge">{todos.length} total</span>
          </div>
        </header>

        <form className="add-form" onSubmit={addTodo}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="todo-input"
            aria-label="New task"
          />
          <button type="submit" className="add-button">
            Add
          </button>
        </form>

        {todos.length > 0 && (
          <div className="filters">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-button ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        )}

        {visibleTodos.length === 0 ? (
          <p className="empty-message">
            {todos.length === 0
              ? 'No tasks yet. Add one above to get started.'
              : `No ${filter} tasks.`}
          </p>
        ) : (
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <button
                  type="button"
                  className={`check-button ${todo.completed ? 'checked' : ''}`}
                  onClick={() => toggleTodo(todo.id)}
                  aria-label={todo.completed ? 'Mark as not done' : 'Mark as done'}
                >
                  {todo.completed ? '✓' : ''}
                </button>

                <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                  {todo.text}
                </span>

                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="Delete task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <footer className="footer">
            <span>
              {completed} completed · {remaining} remaining
            </span>
            {completed > 0 && (
              <button type="button" className="clear-button" onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  )
}

export default App
