import { useEffect, useRef, useState } from 'react'

export type Task = {
  id: number
  title: string
  completed: boolean
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const nextId = useRef(0)
  const remaining = tasks.filter((task) => !task.completed).length

  useEffect(() => {
    document.title = `${remaining} remaining | React Learning Tasks`

    return () => {
      document.title = 'React Learning Tasks'
    }
  }, [remaining])

  function addTask(title: string) {
    const newTask = { id: nextId.current++, title, completed: false }
    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  function toggleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function updateTask(id: number, title: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, title } : task)),
    )
  }

  function deleteTask(id: number) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  return { tasks, remaining, addTask, updateTask, toggleTask, deleteTask }
}
