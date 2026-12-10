import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { useTasks } from './useTasks'
import type { Task } from './useTasks'
import './App.css'

type TaskItemProps = {
  task: Task
  onToggle: (id: number) => void
  onUpdate: (id: number, title: string) => void
  onDelete: (id: number) => void
}

function validateTitle(title: string) {
  return title.trim().length < 3 ? 'Please enter at least 3 characters.' : ''
}

function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)
  const [error, setError] = useState('')
  const inputId = useId()
  const errorId = useId()

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationError = validateTitle(draft)
    if (validationError) {
      setError(validationError)
      return
    }

    onUpdate(task.id, draft.trim())
    setEditing(false)
  }

  return (
    <li className="task">
      {editing ? (
        <form className="edit-form" onSubmit={handleSave} noValidate>
          <label htmlFor={inputId}>Edit task</label>
          <div className="form-row">
            <input
              id={inputId}
              type="text"
              value={draft}
              maxLength={80}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              onChange={(event) => {
                setDraft(event.target.value)
                if (error) setError('')
              }}
            />
            <button type="submit">Save</button>
            <button
              className="edit-button"
              type="button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
          {error && <p id={errorId} className="error" role="alert">{error}</p>}
        </form>
      ) : (
        <>
          <label className="task-title">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
            />
            <span>{task.title}</span>
          </label>
          <div className="task-actions">
            <button
              className="edit-button"
              type="button"
              onClick={() => {
                setDraft(task.title)
                setError('')
                setEditing(true)
              }}
              aria-label={`Edit ${task.title}`}
            >
              Edit
            </button>
            <button
              className="delete-button"
              type="button"
              onClick={() => onDelete(task.id)}
              aria-label={`Delete ${task.title}`}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}

function App() {
  const { tasks, remaining, addTask, updateTask, toggleTask, deleteTask } = useTasks()
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationError = validateTitle(title)
    if (validationError) {
      setError(validationError)
      return
    }

    addTask(title.trim())
    setTitle('')
    setError('')
  }

  return (
    <main className="app">
      <header>
        <p className="eyebrow">A SIMPLE REACT POC</p>
        <h1>My learning tasks</h1>
        <p className="intro">
          Keep track of what you want to learn, one small step at a time.
        </p>
      </header>

      <section className="card" aria-labelledby="add-task-heading">
        <h2 id="add-task-heading">Add a task</h2>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="task-title">What would you like to learn?</label>
          <div className="form-row">
            <input
              id="task-title"
              type="text"
              value={title}
              maxLength={80}
              placeholder="e.g. Practice React props"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'task-error' : 'task-hint'}
              onChange={(event) => {
                setTitle(event.target.value)
                if (error) setError('')
              }}
            />
            <button type="submit">Add task</button>
          </div>
          {error ? (
            <p id="task-error" className="error" role="alert">{error}</p>
          ) : (
            <p id="task-hint" className="hint">Use 3 to 80 characters.</p>
          )}
        </form>
      </section>

      <section className="card" aria-labelledby="tasks-heading">
        <h2 id="tasks-heading">Your tasks</h2>
        <p className="hint" aria-live="polite">
          {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining
        </p>

        {tasks.length > 0 ? (
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onUpdate={updateTask}
                onDelete={deleteTask}
              />
            ))}
          </ul>
        ) : (
          <p className="empty">No tasks yet. Add one above to get started!</p>
        )}
      </section>
      <p className="footer">Tasks last until you refresh the page.</p>
    </main>
  )
}

export default App
