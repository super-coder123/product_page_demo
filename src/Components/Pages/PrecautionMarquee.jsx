import React from 'react';
import './marquee.css';

const marqueeItems = [
  {
    text: 'Sulfate-free',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_4_6b82e41b-2194-4600-a98b-ebe5c5dcf3bf.png?v=1736426873',
  },
  {
    text: 'Recycle Packaging',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_3_0511a794-137f-4d9c-99ae-06d15a760333.png?v=1736426873',
  },
  {
    text: 'Cruelty-free',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_5.png?v=1736426873',
  },
  {
    text: 'Paraben-free',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171277348_9eb6409d-75ac-463d-82e7-f71954fbe9df.png?v=1736426873',
  },
];

const PrecautionMarquee = () => {
  return (
    <div className="relative overflow-hidden border-t border-b border-[#1212121A] md:py-8 py-5">
      <div className="marquee-container">
        {/* Duplicate the content array to create the endless loop */}
        <div className="marquee-content flex gap-8 md:gap-12 animate-scroll">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-2 flex-none">
              <img
                src={item.imageSrc}
                alt={item.text}
                className="w-8 h-8 md:w-10 md:h-10"
              />
              <div className="text-base md:text-lg text-[#121212] font-light font-proxima">
                {item.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrecautionMarquee;