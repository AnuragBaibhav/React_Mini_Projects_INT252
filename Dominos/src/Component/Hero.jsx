import React, {useState} from 'react';


// const Hero = () => {
//   return (
//     <div className="bg-[#195ca3]"> 
//       <img className="w-[80%] mt-16 ml-[20%]"
//       src="https://www.dominos.co.in/assets/header_bg@2x.png" alt="" />
//       <div> 
//       Domino's online ordering<br></br>
// Yummy pizza delivered fast & fresh
//     </div>
//     </div>
    
//   )
// }

// export default Hero
function Hero() {
  return (
    <div
      className="max-w-full h-98
     flex flex-col md:flex-row justify-between items-center bg-[#1E64AD] p-4"
    >
      <div className="flex flex-col items-center md:items-start text-center md:text-left mr-20">
        <h1 className="text-3xl text-white mb-2">Domino's Online Ordering</h1>
        <h2 className="text-xl text-blue-400 mb-2">
          Yummy Pizza delivered fast & fresh
        </h2>
        <button className="w-80 h-12 px-6 text-xl text-white bg-green-600 shadow-md hover:shadow-lg transition-shadow duration-200">
          ORDER ONLINE NOW
        </button>
        <img
          className="w-[80%] mt-4"
          src="https://www.dominos.co.in/assets/banner_brand_20210922.jpg"
          alt="Banner"
        />
      </div>
      <div className="mt-6 md:mt-0 grow flex justify-end items-end">
        <img
          className="w-full md:w-3/4 max-w-4xl object-cover"
          src="https://www.dominos.co.in/assets/header_bg@2x.png"
          alt="Domino's"
        />
      </div>
    </div>
  );
}

export default Hero;