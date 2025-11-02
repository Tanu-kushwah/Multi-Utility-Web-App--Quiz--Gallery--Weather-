import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface CarouselItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

const Carousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides: CarouselItem[] = [
    {
      id: 1,
      title: "Responsive Web Design",
      description: "Creating beautiful layouts that adapt seamlessly across all devices and screen sizes.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Design"
    },
    {
      id: 2,
      title: "Interactive JavaScript",
      description: "Building dynamic user interfaces with modern JavaScript and engaging interactions.",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Development"
    },
    {
      id: 3,
      title: "API Integration",
      description: "Connecting applications with external services to fetch and display real-time data.",
      image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Integration"
    },
    {
      id: 4,
      title: "Modern CSS Techniques",
      description: "Utilizing advanced CSS features like Grid, Flexbox, and custom properties.",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Styling"
    },
    {
      id: 5,
      title: "Performance Optimization",
      description: "Ensuring fast loading times and smooth user experiences across all platforms.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Performance"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <section id="gallery" className="py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Interactive Image Carousel
          </h2>
          <p className="text-gray-600">
            Explore modern web development concepts through this dynamic carousel
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="relative">
            {/* Main Carousel */}
            <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
                    index === currentSlide ? 'translate-x-0' : 
                    index < currentSlide ? '-translate-x-full' : 'translate-x-full'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
                    <div className="p-6 sm:p-8 text-white">
                      <div className="inline-block bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm mb-3">
                        {slide.category}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-2">{slide.title}</h3>
                      <p className="text-gray-200 max-w-md">{slide.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200 shadow-lg"
            >
              <ChevronLeft className="h-6 w-6 text-gray-800" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200 shadow-lg"
            >
              <ChevronRight className="h-6 w-6 text-gray-800" />
            </button>

            {/* Auto-play Toggle */}
            <button
              onClick={toggleAutoPlay}
              className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200 shadow-lg"
            >
              {isAutoPlaying ? (
                <Pause className="h-5 w-5 text-gray-800" />
              ) : (
                <Play className="h-5 w-5 text-gray-800" />
              )}
            </button>
          </div>

          {/* Thumbnails */}
          <div className="p-6">
            <div className="flex justify-center space-x-2 mb-4">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentSlide 
                      ? 'bg-gradient-to-r from-teal-500 to-blue-500' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Slide Counter */}
            <div className="text-center text-sm text-gray-500">
              {currentSlide + 1} of {slides.length}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-1 mt-4">
              <div 
                className="bg-gradient-to-r from-teal-500 to-blue-500 h-1 rounded-full transition-all duration-100"
                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Carousel Controls Info */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-2">Auto-Play</h4>
            <p className="text-sm text-gray-600">Automatically cycles through slides every 4 seconds</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-2">Navigation</h4>
            <p className="text-sm text-gray-600">Use arrow buttons or dot indicators to navigate</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-2">Touch Friendly</h4>
            <p className="text-sm text-gray-600">Optimized for touch interactions on mobile devices</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;