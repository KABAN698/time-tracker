const TaskInput = (props) => {
  const { title, setTitle, time, setTime, addTask } = props

  return (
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
  )
}

export default TaskInput
