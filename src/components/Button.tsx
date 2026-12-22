const Button = (props) => {
  const { children, onClick, type = "button" } = props

  return (
    <>
      <button type={type} onClick={onClick}>
        {children}
      </button>
    </>
  )
}

export default Button
