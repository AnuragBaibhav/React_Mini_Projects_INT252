import React, {useRef, useState} from 'react'

const App = () => {
    let data = useRef()

  function handleClick(){
    console.log(data.current.value)
  }
  // const [data, setData] = useState("hello world")
    // function handleChange(e){
    //   console.log(e.target.value)
    // }
  
  
  
  // function handleIncrement(){
  //   setCount(count + 1)
  // }
  //  function handleDecrement(){
  //   setCount(count - 1)
  //  }

  return (
    <div >
      <div className='flex justify-center item-center p-7'>
        <input ref={data} className='border p-3 text-3xl ' type="text" />
      <button onClick={handleClick} className='border p-3 bg-green-800 text-white'> click to add data</button> 
      </div>
    {/* {/
 <div className='flex justify-evenly items-center mt-20'>
      <button onClick={handleIncrement} className='bg-red-300 text-3xl w-40'>+</button>
      <h1 className='p-3 m-3 text-3xl'> {count} </h1>
      <button onClick={handleDecrement} className='bg-red-300 text-3xl w-40'>-</button>
    </div> /} */}


      {/* {/ <h1 className='mx-auto text-4xl'>{data}</h1>
      <div>
        <input type="text" /> 
        <button>Add Todo</button>
      </div> /}  */}
    </div>
  )
}

export default App