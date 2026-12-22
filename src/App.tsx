import {useState } from "react"
import TaskUl from "./components/TaskUl"
import TaskInput from "./components/TaskInput"

function App() {
  const [title, setTitle] = useState("")
  const [time, setTime] = useState("")
  const [tasks, setTasks] = useState<string[]>([])
  const [totalTime, setTotalTime] = useState(0)
 
  const addTask = () => {
    setTasks([...tasks, `${title} - ${time} мин`])
    setTotalTime(totalTime + Number(time))
    setTitle("")
    setTime("")

  }

  return (
    <> 
      <div>
        <h1>Трекер времени</h1>
        <h2>Всего: {totalTime} мин</h2>

        <TaskInput
          title={title}
          setTitle={setTitle} 
          time={time} 
          setTime={setTime} 
          addTask={addTask} 
        />

        <TaskUl 
          tasks={tasks}
        />

      </div>
    </>
  )
}

export default App
