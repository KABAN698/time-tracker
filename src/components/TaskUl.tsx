type TaskUlProps = {
  tasks: string[]
}

const TaskUl = ({tasks}: TaskUlProps) => {

  return (
    <ul>
      {tasks.map((item, index) => (
        <li key={index}>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default TaskUl
