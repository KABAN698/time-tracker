import { useState } from "react"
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
    <div>
      <h1>Трекер времени</h1>
      <h2>Всего: {totalTime} мин</h2>

      <TaskInput
        addTask={addTask}
      />
      <TaskUl tasks={tasks} />
    </div>
  )
}

export default App
