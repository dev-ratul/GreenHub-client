import React, { useEffect, useState } from "react";

const slides = [
  {
    image: "https://i.postimg.cc/sgPjjx98/pexels-dianne-60973-226424.jpg",
    title: "Bring Nature Home",
    description:
      "Transform any space into a green sanctuary. Feel the peace, beauty, and calm that plants bring to your life.",
  },
  {
    image: "https://i.postimg.cc/xCpjwZy1/pexels-igor-starkov-233202-1145257.jpg",
    title: "Grow with Purpose",
    description:
      "Master gardening with simple steps. From seed to bloom, discover the joy of nurturing life.",
  },
  {
    image: "https://i.postimg.cc/qRJzVnPj/pexels-jill-wellington-1638660-413735.jpg",
    title: "Eco-Friendly Gardening",
    description:
      "Garden for a better planet. Learn sustainable practices that make your garden—and Earth—thrive.",
  },
];

const Slider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrent(index);

  return (
    <div className="relative w-full h-[90vh] overflow-hidden rounded-2xl shadow-2xl mt-10 group">
      {/* Slide images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-20" : "opacity-0 z-10"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

          {/* Text Box */}
          <div className="absolute inset-0 flex items-center justify-center px-6 md:px-12 z-30">
            <div className="bg-white/10 backdrop-blur-lg p-6 md:p-10 rounded-2xl text-white text-center max-w-3xl shadow-2xl animate-fade-in-up">
              <h2 className="text-3xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="text-md md:text-xl mb-6 drop-shadow-md leading-relaxed">
                {slide.description}
              </p>
              
            </div>
          </div>
        </div>
      ))}

      {/* Pagination Dots */}
      <div className="absolute bottom-6 w-full flex justify-center z-40 space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current ? "bg-green-500 scale-125" : "bg-white/40"
            }`}
            onClick={() => goToSlide(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Slider;
