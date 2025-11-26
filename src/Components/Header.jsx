
export const Header = ({text = "Review App"}) => {
  return (
    <>
        <header className="text-3xl text-center p-3 bg-blue-500 text-white">
            {text}
        </header>
    </>
  )
}
