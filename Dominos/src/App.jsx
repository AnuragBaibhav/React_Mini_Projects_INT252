import { useState } from "react";
import Navbar from "./Component/Navbar.jsx";
import Hero from "./Component/Hero.jsx";
import Home from "./Component/Home.jsx";
import Card from "./Component/Card.jsx";
import ImageSlider from "./Component/ImageSlider.jsx";
import Explore from "./Component/Explore.jsx";

function App() {
  const [count, setCount] = useState(0);

  // Banners for slider
  const sliderImages = [
    "/images/offer1.png",
    "/images/offer2.png",
    "/images/offer3.png"
  ];

  return (
    <>
      <Navbar />
      <Hero />
      <Home />
      <Card />
      <div className="mt-10">
        <ImageSlider images={sliderImages} interval={3500} />
      </div>
      <Explore />
    </>
  );

}

export default App;
