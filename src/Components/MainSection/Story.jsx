import React from 'react';

const Story = () => {
  // Mock data for video cards
  const videoCards = [
    {
      id: 1,
      // Placeholder for actual video URL
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_a8obm8jeu7yel0sppk61nogk.mp4#t=0.1', 
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    {
      id: 2,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_e1sxl3tr2oq3i8jg4zt36rq2.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    {
      id: 3,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_d9dypz6u6me6bng3mxuf49rl.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    {
      id: 4,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    
    {
      id: 5,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    {
      id: 5,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    {
      id: 5,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    {
      id: 5,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
    {
      id: 5,
      videoUrl: 'https://www.skincarepersonaltouch.com/cdn/shop/files/quinn_bab3instgq8ysxjslnmgnfok.mp4#t=0.1',
      title: 'Sunstalker Korea 3-1 Wat...',
      price: '₹599',
      originalPrice: '₹699',
    },
  ];

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Centered Title */}
        <h2 className="text-4xl font-serif text-center text-gray-800 mb-12">Skin Stories Unfold</h2>

        {/* Video Cards Section - Horizontal scroll for overflow */}
        <div className="flex overflow-x-auto mx-10  gap-6 pb-4 py-5 justify-center scrollbar-hide">
          {videoCards.map((card) => (
            <div
              key={card.id}
              className="flex-none w-64 bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300"
            >
              <div className="relative w-full h-80 bg-gray-200 flex items-center justify-center">
                {/* Video element with autoplay, muted, and loop */}
                <video
                  src={card.videoUrl}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline // Ensures video plays correctly on iOS devices
                />
              </div>
              <div className="p-4 bg-gray-800 text-white">
                <h3 className="text-sm font-medium truncate mb-1">{card.title}</h3>
                <div className="flex items-baseline space-x-2">
                  <span className="text-lg font-bold">{card.price}</span>
                  <span className="text-sm line-through opacity-75">{card.originalPrice}</span>
                </div>
                {/* Placeholder for the small product image at the bottom left */}
                <div className="mt-2 flex items-center">
                    <img 
                        src="https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278360_dec7cd59-441e-4752-83a7-6292a703ca8f.png?v=1753879562&width=2000"
                        alt="Product icon" 
                        className="w-8 h-8 rounded-full border border-gray-600 mr-2"
                    />
                    <span className="text-xs text-gray-400">Shop Now</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Story;