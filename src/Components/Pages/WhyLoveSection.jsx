// src/components/WhyLoveSection.jsx
import React from 'react';
import { whyLoveData } from '../../assets/whyLoveData.jsx'; // Ensure the path is correct

const WhyLoveSection = () => {
  return (
    <div className="py-16 md:py-24 font-georgia bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 md:mb-12">
          Why you will love it
        </h2>
        <div className="flex flex-row md:justify-center items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar whitespace-nowrap px-4 md:px-0">
          {whyLoveData.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-2 md:p-4 gap-3 border border-gray-200 rounded-full bg-white flex-none"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#dfcdb3] flex-none">
                {item.icon}
              </div>
              <span className="text-base md:text-lg text-gray-800 flex-none">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyLoveSection;