const TaskUl = (props) => {
  const { tasks } = props 

  return (
    <ul>
      {tasks.map((item) => (
        <li>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default TaskUl
