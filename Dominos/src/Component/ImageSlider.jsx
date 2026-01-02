import { useState } from "react";

function ImageSlider() {
  const [current, setCurrent] = useState(0);

  const images = [
    "https://api.dominos.co.in/prod-olo-api/images/amazon_home_20210412.jpg",
    "https://api.dominos.co.in/prod-olo-api/images/Home_Paytm_20210519.jpg",
    "https://api.dominos.co.in/prod-olo-api/images/Home_airtel_30082020.jpg",
    "https://api.dominos.co.in/prod-olo-api/images/Home_Freecharge_20210405.jpg",
  ];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  if (images.length === 0) {
    return <div className="text-center p-8">No images to display</div>;
  }

  return (
    <div>
      <div className="relative w-full max-w-5xl h-72 mx-auto overflow-hidden rounded-xl shadow-lg">
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`slide-${index}`}
              className="w-full h-full object-cover shrink-0"
            />
          ))}
        </div>
<button
  onClick={prevSlide}
  className="w-12 h-12 absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white flex items-center justify-center hover:bg-black/70 rounded-full"
>
  ❯
</button>
<button
  onClick={nextSlide}
  className="w-12 h-12 absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white flex items-center justify-center hover:bg-black/70 rounded-full"
>
  ❯
</button>
      </div>
    </div>
  );
}

export default ImageSlider;