// import React, { useState } from 'react';

// const images = [
//     {
//     src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/IMG-7435.jpg?v=1757611304&width=1946',
//     alt: 'Main Sunscreen Product',
//     thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/IMG-7435.jpg?v=1757611304&width=1946',
//   },
//   {
//     src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/3_24e058ba-19dc-40b8-a05b-a4c4aba17e2a.png?v=1757611304&width=1946',
//     alt: 'Sunscreen Product Details 1',
//     thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/3_24e058ba-19dc-40b8-a05b-a4c4aba17e2a.png?v=1757611304&width=1946',
//   },
//   {
//     src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/1_dd90f1e4-0326-4ca8-b3a2-23eb1d5c77b8.png?v=1757611304&width=1946',
//     alt: 'Sunscreen Product Details 2',
//     thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/1_dd90f1e4-0326-4ca8-b3a2-23eb1d5c77b8.png?v=1757611304&width=1946',
//   },
//   {
//     src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/8_d5e8d370-e22a-404e-9900-36f15ae3386f.png?v=1757611304&width=1946',
//     alt: 'Best Seller Sunscreen',
//     thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/8_d5e8d370-e22a-404e-9900-36f15ae3386f.png?v=1757611304&width=1946',
//   },
//   {
//     src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/2_ccdf68cc-2da2-476e-8e88-762b8fd7a3a5.png?v=1757611304&width=1946',
//     alt: 'Sunscreen Ingredients',
//     thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/2_ccdf68cc-2da2-476e-8e88-762b8fd7a3a5.png?v=1757611304&width=1946',
//   },
//   {
//     src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/4_6493d9fe-a0ab-43de-89de-5caeccb81686.png?v=1757611304&width=1946',
//     alt: 'No White Cast Feature',
//     thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/4_6493d9fe-a0ab-43de-89de-5caeccb81686.png?v=1757611304&width=1946',
//   },
// ];

// const Image = () => {
//   const [selectedImage, setSelectedImage] = useState(images[0]); // Start with the first image selected

//   return (
//     <div className="container mx-auto p-4 max-w-5xl"> {/* Adjust max-w-5xl for desired width */}
//       {/* Large Image Section */}
//       <div className="w-full mb-4">
//         <img
//           src={selectedImage.src}
//           alt={selectedImage.alt}
//           className="w-full h-auto object-cover rounded-lg shadow-md"
//         />
//       </div>

//       {/* Thumbnail Image List */}
//       <div className="flex  justify-center gap-4"> {/* Use flex-wrap for responsiveness */}
//         {images.map((image, index) => (
//           <div
//             key={index}
//             className={`
//               w-24 h-20 sm:w-28 sm:h-24 md:w-32 md:h-28 lg:w-36 lg:h-32 // Responsive sizing for thumbnails
//               cursor-pointer border-2 rounded-lg overflow-hidden
//               ${selectedImage.src === image.src ? 'border-indigo-500 shadow-lg' : 'border-gray-300'}
//               hover:border-indigo-400 transform hover:scale-110 transition-all duration-400
//             `}
//             onClick={() => setSelectedImage(image)}
//           >
//             <img
//               src={image.thumbnail}
//               alt={`Thumbnail ${index + 1}`}
//               className="w-full h-full object-cover"
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Image;

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const images = [
  {
    src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/IMG-7435.jpg?v=1757611304&width=1946',
    alt: 'Main Sunscreen Product',
    thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/IMG-7435.jpg?v=1757611304&width=1946',
  },
  {
    src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/3_24e058ba-19dc-40b8-a05b-a4c4aba17e2a.png?v=1757611304&width=1946',
    alt: 'Sunscreen Product Details 1',
    thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/3_24e058ba-19dc-40b8-a05b-a4c4aba17e2a.png?v=1757611304&width=1946',
  },
  {
    src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/1_dd90f1e4-0326-4ca8-b3a2-23eb1d5c77b8.png?v=1757611304&width=1946',
    alt: 'Sunscreen Product Details 2',
    thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/1_dd90f1e4-0326-4ca8-b3a2-23eb1d5c77b8.png?v=1757611304&width=1946',
  },
  {
    src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/8_d5e8d370-e22a-404e-9900-36f15ae3386f.png?v=1757611304&width=1946',
    alt: 'Best Seller Sunscreen',
    thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/8_d5e8d370-e22a-404e-9900-36f15ae3386f.png?v=1757611304&width=1946',
  },
  {
    src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/2_ccdf68cc-2da2-476e-8e88-762b8fd7a3a5.png?v=1757611304&width=1946',
    alt: 'Sunscreen Ingredients',
    thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/2_ccdf68cc-2da2-476e-8e88-762b8fd7a3a5.png?v=1757611304&width=1946',
  },
  {
    src: 'https://www.skincarepersonaltouch.com/cdn/shop/files/4_6493d9fe-a0ab-43de-89de-5caeccb81686.png?v=1757611304&width=1946',
    alt: 'No White Cast Feature',
    thumbnail: 'https://www.skincarepersonaltouch.com/cdn/shop/files/4_6493d9fe-a0ab-43de-89de-5caeccb81686.png?v=1757611304&width=1946',
  },
];

const Image = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const galleryRef = useRef(null);
  const thumbnailsRef = useRef(null);

  // This effect will run whenever currentSlideIndex changes
  useEffect(() => {
    if (thumbnailsRef.current) {
      // Find the element of the currently selected thumbnail
      const selectedThumbnail = thumbnailsRef.current.children[currentSlideIndex];
      if (selectedThumbnail) {
        // Scroll the thumbnails container to bring the selected thumbnail into view
        selectedThumbnail.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center', // This centers the thumbnail
        });
      }
    }
  }, [currentSlideIndex]);

  const goToPrevSlide = () => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNextSlide = () => {
    setCurrentSlideIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handleThumbnailClick = (index) => {
    setCurrentSlideIndex(index);
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      {/* Large Image Slider */}
      <div className="relative w-full overflow-hidden mb-4 rounded-lg shadow-md">
        <div
          ref={galleryRef}
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>
        
        {/* Navigation Buttons */}
        <button
          onClick={goToPrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full focus:outline-none hover:bg-black/70 transition"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </button>
        <button
          onClick={goToNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full focus:outline-none hover:bg-black/70 transition"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Thumbnail Image Slider */}
      <div className="overflow-x-hidden py-2">
        <div 
          ref={thumbnailsRef} 
          className="flex justify-center md:justify-start space-x-4"
        >
          {images.map((image, index) => (
            <div
              key={index}
              className={`
                flex-shrink-0 w-24 h-20 sm:w-28 sm:h-24 md:w-32 md:h-28 lg:w-36 lg:h-32
                cursor-pointer border-2 rounded-lg overflow-hidden
                ${currentSlideIndex === index ? 'border-indigo-500 shadow-lg' : 'border-gray-300'}
                hover:border-indigo-400 transform hover:scale-105 transition-all duration-200
              `}
              onClick={() => handleThumbnailClick(index)}
            >
              <img
                src={image.thumbnail}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Image;