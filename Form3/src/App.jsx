import { useState } from 'react'
import Api from './Components/Api'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Api />
    </>
  )
}

export default App
