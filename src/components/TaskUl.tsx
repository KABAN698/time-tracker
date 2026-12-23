type TaskUlProps = {
  tasks: string[]
}

const TaskUl = ({ tasks }: TaskUlProps) => {
  return (
    <ul className="task-list">
      {tasks.map((item, index) => (
        <li className="task-item" key={index}>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default TaskUl
