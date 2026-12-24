import type { Task } from "../App"

type TaskUlProps = {
  tasks: Task[]
}

const TaskUl = ({ tasks }: TaskUlProps) => {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className="task-item" key={task.id}>
          {task.title} - {task.time} мин
        </li>
      ))}
    </ul>
  )
}

export default TaskUl
