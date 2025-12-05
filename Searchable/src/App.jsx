import { Shop } from "./Shop"

function App() {

  return (
    <>
      <div className="flex flex-col gap-10 pt-15 items-center  h-screen ">
        <h1 className="text-8xl cursive text-[#2c2c2c]">Searchable</h1>
        <Shop />
      </div>
    </>
  )
}

export default App
