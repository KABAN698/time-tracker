import type { ReactNode } from "react"

type ButtonProps = {
  children: ReactNode
  onClick?: () => void
  type?: "button" | "submit" | "reset"
}

const Button = (props: ButtonProps) => {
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
