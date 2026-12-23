import { useState } from "react"
import Input from "./Input"
import Button from "./Button"

type TaskInputProps = {
  addTask: (title: string, time: string) => void
}

const TaskInput = ({ addTask }: TaskInputProps) => {
  const [title, setTitle] = useState("")
  const [time, setTime] = useState("")

  const handleAdd = () => {
    if (!title.trim() || !time) return
    addTask(title, time)
    setTitle("")
    setTime("")
  }

  return (
    <div className="form">
      <Input
        className="input input-title"
        type="text"
        placeholder="Задача"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Input
        className="input input-time"
        type="number"
        placeholder="Минуты"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <Button className="btn" onClick={handleAdd}>
        Добавить
      </Button>
    </div>
  )
}

export default TaskInput
