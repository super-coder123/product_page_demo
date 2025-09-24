import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { celebrityReviews } from '../../assets/celebrityReviewsData';

const CelebrityReviews = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);

  const handlePrev = () => {
    if (swiperInstance) {
      swiperInstance.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperInstance) {
      swiperInstance.slideNext();
    }
  };

  return (
    <div className="bg-[#dfcdb3] py-12 md:py-16 text-black font-sans">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col items-start justify-between md:flex-row md:items-center mb-8">
          <h2 className="text-4xl font-bold mb-4 md:mb-0 lg:text-5xl">
            Icons Love Personal Touch
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrev}
              className="flex items-center justify-center w-10 h-10 bg-white border border-gray-300 transition-colors duration-200 hover:bg-gray-100"
            >
              &larr;
            </button>
            <button
              onClick={handleNext}
              className="flex items-center justify-center w-10 h-10 bg-white border border-gray-300 transition-colors duration-200 hover:bg-gray-100"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div>
          <Swiper
            onSwiper={setSwiperInstance}
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            className="w-full"
          >
            {celebrityReviews.map((review, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col h-full bg-white shadow-md">
                  {review.celebImage && (
                    <div className="relative w-full pb-[100%] overflow-hidden">
                      <img
                        src={review.celebImage}
                        alt={review.celebName}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4 bg-white flex-grow flex flex-col justify-end">
                    <h3 className="text-lg font-semibold text-gray-800 leading-tight">
                      {review.celebName}
                    </h3>
                    <p className="text-sm text-gray-600 leading-tight">
                      {review.reviewText}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default CelebrityReviews;