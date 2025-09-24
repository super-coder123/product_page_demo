import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Make sure this path is correct
import { reviewsData } from '../../assets/reviewdata';

const CustomerReviewsSlider = () => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className={`text-xl ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h2 className="text-3xl font-bold mb-8 text-center">Customer Reviews</h2>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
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
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper pb-12"
      >
        {reviewsData.map((review) => (
          <SwiperSlide key={review.id}>
            <div className="bg-white p-6 border rounded-lg shadow-md h-full flex flex-col">
              <div className="flex items-center space-x-2 mb-2">
                <span className="flex">
                  {renderStars(review.rating)}
                </span>
              </div>
              <h4 className="font-semibold text-lg mb-1">{review.author}</h4>
              <p className="text-gray-700 text-sm flex-grow">{review.text}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CustomerReviewsSlider;