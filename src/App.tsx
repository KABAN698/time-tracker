import {useState } from "react"

function App() {
  const [title, setTitle] = useState("")
  const [time, setTime] = useState("")
  const [tasks, setTasks] = useState([])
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

        <div>
          <input 
          type="text" 
          placeholder="Задача"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          />
          <input 
          type="number" 
          placeholder="Минуты"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          /> 
          <button onClick={addTask}>Добавить</button>
        </div>

        <ul>
          {tasks.map((item) => (
            <li>
              {item}
            </li>
          ))}
        </ul>

      </div>
    </>
  )
}

export default App
