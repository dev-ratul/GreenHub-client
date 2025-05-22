import React, { useEffect, useState } from 'react';

const Slider = () => {
  const slides = [
    {
      image: "https://i.postimg.cc/sgPjjx98/pexels-dianne-60973-226424.jpg",
      title: "Bring Nature Home",
      description:
        "Whether you have a spacious backyard or a small balcony, gardening can bring life, color, and tranquility to your home. Discover how growing your own plants not only beautifies your environment but also improves your mental well-being. Start your gardening journey today and reconnect with nature in the most rewarding way."
    },
    {
      image: "https://i.postimg.cc/xCpjwZy1/pexels-igor-starkov-233202-1145257.jpg",
      title: "Step-by-Step Guide to Growing a Thriving Garden",
      description:
        "From selecting the right soil and seeds to watering and pruning, gardening is an art that anyone can master with a little patience and care. Learn practical tips to cultivate flowers, herbs, and vegetables that flourish season after season. Whether you're a beginner or have a green thumb, our expert advice will help your garden thrive."
    },
    {
      image: "https://i.postimg.cc/qRJzVnPj/pexels-jill-wellington-1638660-413735.jpg",
      title: "Essential Tips for Sustainable and Healthy Gardening",
      description:
        "Create an eco-friendly garden by embracing organic practices, conserving water, and encouraging beneficial wildlife. Sustainable gardening not only protects the environment but also produces healthier plants and tastier harvests. Discover the secrets to nurturing your garden with love while making a positive impact on the planet.",
    },
    
    
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const isEven = currentIndex % 2 === 0;

  return (
    <div className="w-full max-w-7xl mx-auto my-10 bg-white rounded-lg overflow-hidden shadow-lg flex flex-col md:flex-row items-center md:h-[600px] transition-all duration-1000 ">
      {isEven ? (
        <>
          {/* Image Left */}
          <div className="md:w-1/2 w-full h-[300px] md:h-full">
            <img
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Text Right */}
          <div className="md:w-1/2 w-full p-6 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
              {slides[currentIndex].title}
            </h2>
            <p className="text-gray-700 text-base md:text-lg">
              {slides[currentIndex].description}
            </p>
          </div>
        </>
      ) : (
        <>
          {/* Text Left */}
          <div className="md:w-1/2 w-full p-6 text-center md:text-left order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
              {slides[currentIndex].title}
            </h2>
            <p className="text-gray-700 text-base md:text-lg">
              {slides[currentIndex].description}
            </p>
          </div>
          {/* Image Right */}
          <div className="md:w-1/2 w-full h-[300px] md:h-full order-1 md:order-2">
            <img
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              className="w-full h-full object-cover"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Slider;