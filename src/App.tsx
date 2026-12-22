

function App() {
  return (
    <>
      <div>
        <h1>Трекер времени</h1>
        <h2>Всего: 100 мин</h2>

        <form>
          <input type="text" placeholder="Задача"/>
          <input type="number" placeholder="Минуты"/> 
          <button type="submit">Добавить</button>
        </form>

        <ul>
          <li>
            <span>Английский - 40 мин</span>
            <button>Удалить</button>
          </li>
        </ul>

      </div>
    </>
  )
}

export default App
