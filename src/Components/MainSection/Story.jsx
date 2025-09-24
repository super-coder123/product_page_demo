import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const Story = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const galleryRef = useRef(null);

  // This effect scrolls the container when the slide index changes
  useEffect(() => {
    if (galleryRef.current) {
      const selectedVideoCard = galleryRef.current.children[currentSlideIndex];
      if (selectedVideoCard) {
        selectedVideoCard.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    }
  }, [currentSlideIndex]);

  const goToPrev = () => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === 0 ? videoCards.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === videoCards.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Your video cards data
  const videoCards = [
    { id: 1, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_a8obm8jeu7yel0sppk61nogk.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 2, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_e1sxl3tr2oq3i8jg4zt36rq2.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 3, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_d9dypz6u6me6bng3mxuf49rl.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 4, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 5, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 6, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 7, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 8, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
    { id: 9, videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1', title: 'Sunstalker Korea 3-1 Wat...', price: '₹599', originalPrice: '₹699' },
  ];

  const productImage = "https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278360_dec7cd59-441e-4752-83a7-6292a703ca8f.png?v=1753879562&width=2000";

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Centered Title */}
        <h2 className="text-4xl font-serif text-center text-gray-800 mb-12">Skin Stories Unfold</h2>

        {/* Video Cards Section with Slider Controls */}
        <div className="relative mx-15">
          <div
            ref={galleryRef}
            className="flex overflow-x-hidden gap-6 pb-4 py-5 scrollbar-hide"
          >
            {videoCards.map((card, index) => (
              <div
                key={index}
                className="flex-none w-64 rounded-lg shadow-md overflow-hidden transform transition-transform duration-300"
              >
                <div className="relative w-full h-80 bg-gray-200">
                  <video
                    src={card.videoUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-4 text-white z-10 bg-gradient-to-t from-black via-black/30 to-transparent">
                    <h3 className="text-sm font-medium truncate mb-1">{card.title}</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-lg font-bold">{card.price}</span>
                      <span className="text-sm line-through opacity-75">{card.originalPrice}</span>
                    </div>
                    <div className="mt-2 flex items-center">
                        <img 
                            src={productImage}
                            alt="Product icon" 
                            className="w-8 h-8 rounded-full border border-gray-600 mr-2"
                        />
                        <span className="text-xs text-gray-400">Shop Now</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full z-20 focus:outline-none"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full z-20 focus:outline-none"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Story;