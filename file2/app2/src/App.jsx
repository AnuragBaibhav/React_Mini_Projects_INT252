import { useState } from 'react'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      

      {/* <p className="text-red-500 text-9xl">Anurag Baibhav❤️ </p> */}
      <p className="ml-[96%] text-blue-950">Skip</p>
    <div className="mx-6 my-6 p-6 ">
        <p className="text-blue-950 text-2xl font-bold">
          <img src="https://m.dominos.co.in/postorder-ui/images/appLogo@2x.png" alt="" /></p>
        <br />
        <p className="font-bold">Login to unlock awesome benefits</p>


        <grid className="grid grid-cols-3 gap-4 mt-4">
        <div className="grid grid-cols-2 gap-4 mt-4">
          Personalized Offers</div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          Loyalty Rewards</div>
          <div className="grid grid-cols-2 gap-4 mt-4">
          Easy Payments</div>
        </grid>
        <br></br>
        <p className="text-blue-950 text-sm absolute mt-[5px] ml-2 bg-white px-1">Mobile Number</p>
        {/* <label class="text-sm text-blue-950 absolute -mt-6 ml-2 bg-white px-1">
    Mobile Number
  </label> */}
        <input className="border-2 border-blue-950 rounded-md p-2 mt-4 w-full text-black" type="number" placeholder="+91" />
    </div>

    </>
  )
}

export default App
 