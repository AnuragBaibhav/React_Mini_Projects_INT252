import { useState } from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {increment,decrement,reset} from './CounterSlice'

function App() {
  const count=useSelector((state)=>state.counter.value);
  const dispatch=useDispatch();

  return (
    <div >
      {console.log(count,"coun")}
      <h1>Counter:{count}</h1>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
      <button onClick={()=>dispatch(reset())}>Reset</button>
    </div>
  )
} 

export default App
