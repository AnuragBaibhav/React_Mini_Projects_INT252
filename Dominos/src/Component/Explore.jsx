import React from 'react'

const Explore = () => {
      const data = [
    {
      img: "https://www.dominos.co.in/assets/menu@2x.png",
      name: "OUR MENU",
      about: "asdfghjkl qwertyuiop asdfghjkl agagga",
    },
    {
      img: "https://www.dominos.co.in/assets/menu@2x.png",
      name: "OUR MEN",
      about: "asdfghjkl qwertyuiop asdfghjkl agagga",
    },
    {
      img: "https://www.dominos.co.in/assets/menu@2x.png",
      name: "OUR ME",
      about: "asdfghjkl qwertyuiop asdfghjkl agagga",
    },
    {
      img: "https://www.dominos.co.in/assets/menu@2x.png",
      name: "OUR M",
      about: "asdfghjkl qwertyuiop asdfghjkl agagga",
    },
  ];
  return (
    <div className="w-full ml-40">
      <h1 className="text-gray-500 text-3xl font-bold mt-10">Explore</h1>
      <div className="flex  flex-row gap-2 pb-2">
        {data.map((data) => (
          <div>
            <div className="w-75 h-65 flex  flex-col justify-center items-center  border border-dotted  border-b-0 p-3 mt-7">
              <img className="w-16" src={data.img} alt="" />
              <h2 className="text-xl font-bold">{data.name}</h2>
              <p className="text-center">{data.about}</p>
            </div>
            <div>
              <button className="w-75 h-10  text-lg font-bold text-red-600 border border-black border-dotted">
                Discover Pizza
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
