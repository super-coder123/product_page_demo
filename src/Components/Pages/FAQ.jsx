// src/components/FAQ.jsx
import React, { useState } from 'react';
import { faqData } from '../../assets/faq'; // Ensure the path is correct

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl font-bold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div>
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg mb-4 shadow-sm transition-all duration-300 ${
                index === activeIndex ? 'active-faq' : ''
              }`}
            >
              <div
                className="flex justify-between items-center p-6 cursor-pointer"
                onClick={() => handleToggle(index)}
              >
                <span className="font-semibold text-lg">{item.question}</span>
                <span className="text-xl font-bold transition-transform duration-300 transform">
                  {index === activeIndex ? '−' : '+'}
                </span>
              </div>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  index === activeIndex ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="p-6 pt-0 text-gray-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;