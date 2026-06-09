'use client';

import { cars } from '@/app/data/cars';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function CarBanner() {
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Extend cars array for infinite loop effect
  const displayCars = [...cars, ...cars, ...cars];

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cars.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cars.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + cars.length) % cars.length);
    setIsAutoPlay(false);
  };

  return (
    <div className="w-full bg-gradient-to-b from-gray-900 to-gray-800 overflow-hidden">
      <div className="relative h-[500px] md:h-[600px] lg:h-[700px]">
        {/* Carousel Container */}
        <div className="relative w-full h-full flex items-center">
          {/* Images Track */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out h-full"
              style={{
                transform: `translateX(calc(-${currentIndex * 100}%))`,
              }}
            >
              {displayCars.map((car, index) => (
                <div
                  key={index}
                  className="min-w-full h-full flex-shrink-0 relative group"
                >
                  {/* Car Image with Overlay */}
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Dark Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                </div>
              ))}
            </div>
          </div>

          {/* Car Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-8 md:p-16">
            <div className="max-w-4xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                {cars[currentIndex].name}
              </h2>
              <p className="text-lg md:text-xl text-gray-200 mb-6 max-w-2xl drop-shadow-lg">
                {cars[currentIndex].description}
              </p>
              <div className="flex flex-wrap gap-4 md:gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 text-2xl">🚗</span>
                  <div>
                    <p className="text-gray-300 text-sm">Hãng xe</p>
                    <p className="text-white font-semibold">{cars[currentIndex].brand}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-400 text-2xl">📅</span>
                  <div>
                    <p className="text-gray-300 text-sm">Năm sản xuất</p>
                    <p className="text-white font-semibold">{cars[currentIndex].year}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400 text-2xl">💰</span>
                  <div>
                    <p className="text-gray-300 text-sm">Giá</p>
                    <p className="text-white font-semibold">
                      {(cars[currentIndex].price / 1000000000).toFixed(1)} Tỷ
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105 shadow-lg">
                  Xem Chi Tiết
                </button>
                <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-lg font-bold transition border-2 border-white backdrop-blur-sm">
                  Liên Hệ Tư Vấn
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition backdrop-blur-sm"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition backdrop-blur-sm"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {cars.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'bg-blue-500 w-8 h-3'
                  : 'bg-white/40 hover:bg-white/60 w-3 h-3'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play Toggle Button */}
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="absolute top-8 right-8 z-20 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full text-sm font-semibold transition backdrop-blur-sm border border-white/30"
        >
          {isAutoPlay ? '⏸ Tạm Dừng' : '▶ Phát'}
        </button>
      </div>
    </div>
  );
}
