import { useState } from "react"
import "./App.css"
import TaskUl from "./components/TaskUl"
import TaskInput from "./components/TaskInput"

export type Task = {
  id: number
  title: string
  time: number
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [totalTime, setTotalTime] = useState(0)

  const deleteTask = (id: number) => {
    const taskToDelete = tasks.find((task) => task.id === id)
    setTasks(tasks.filter((task) => task.id !== id))
    if (taskToDelete) {
      setTotalTime(totalTime - taskToDelete.time)
    }
  }

  const addTask = (title: string, time: string) => {
  const tasksWithId: Task = {
      id: Date.now(),
      title: title,
      time: Number(time)
    }

    setTasks([...tasks, tasksWithId])
    setTotalTime(totalTime + Number(time)) 
  }

  return (
    <div className="app">
      <h1 className="title">Трекер времени</h1>
      <h2 className="total">Всего: {totalTime} мин</h2>

      <TaskInput addTask={addTask} />
      <TaskUl tasks={tasks} deleteTask={deleteTask}/>
    </div>
  )
}

export default App
