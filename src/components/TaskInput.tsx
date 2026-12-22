import Input from "./Input"
import Button from "./Button"

type TaskInputProps = {
  title: string
  setTitle: (value: string) => void
  time: string
  setTime: (value: string) => void
  addTask: () => void
}

const TaskInput = (props: TaskInputProps) => {
  const { title, setTitle, time, setTime, addTask } = props

  return (
    <div>
      <Input
        type="text"
        placeholder="Задача"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Input
        type="number"
        placeholder="Минуты"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <Button onClick={addTask}>Добавить</Button>  
    </div>
  )
}

export default TaskInput
