import Input from "./Input"
import Button from "./Button"

const TaskInput = (props) => {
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
