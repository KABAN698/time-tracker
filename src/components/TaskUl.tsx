import type { Task } from "../App"

type TaskUlProps = {
  tasks: Task[]
  deleteTask: (id: number) => void
}

const TaskUl = ({ tasks, deleteTask }: TaskUlProps) => {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className="task-item" key={task.id}>
          {task.title} - {task.time} мин
          <button className="btn-delete" onClick={() => deleteTask(task.id)}>
            Удалить
          </button>
        </li>
      ))}
    </ul>
  )
}

export default TaskUl
