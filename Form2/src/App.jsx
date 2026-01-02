import { useState } from 'react'
import Form from './Components/Form'


function App() {

  const [data,setData]=useState([])
  const handleAdd=(obj)=>{
    setData([...data,obj])
    console.log(data)
  }
  return (
    <>
      <Form handleAdd={handleAdd} data={data}/>
    </>
  )
}

export default App
