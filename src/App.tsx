import { useState } from "react"
import "./App.css"
import TaskUl from "./components/TaskUl"
import TaskInput from "./components/TaskInput"

function App() {
  const [tasks, setTasks] = useState<string[]>([])
  const [totalTime, setTotalTime] = useState(0)

  const addTask = (title: string, time: string) => {
    setTasks([...tasks, `${title} - ${time} мин`])
    setTotalTime(totalTime + Number(time))
  }

  return (
    <div className="app">
      <h1 className="title">Трекер времени</h1>
      <h2 className="total">Всего: {totalTime} мин</h2>

      <TaskInput addTask={addTask} />
      <TaskUl tasks={tasks} />
    </div>
  )
}

export default App
