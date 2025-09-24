import React, { useState } from 'react';

const howToUseData = [
  {
    title: 'Prep Your Skin',
    content: 'Cleanse your face to eliminate dirt and oils, ensuring a smooth base for optimal absorption.',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/Rectangle_759_1_a2788ccd-89a3-422a-a409-8e1384f11d5b.png?v=1753880278',
  },
  {
    title: 'Smooth it On',
    content: 'Dispense two finger lengths of product onto your fingers. Apply as a uniform layer to your face and neck. Apply a generous layer to your face and neck, blending evenly for hydration and SPF protection.',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278208_1_04cfe711-721c-4052-a4a7-0c9d6acfa677.png?v=1753880319',
  },
  {
    title: 'Stay Protected',
    content: 'Reapply throughout the day, especially after perspiration or sun exposure, to maintain maximum sun defense.',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/DeWatermark.ai_1736494654177_2_4f7687f6-71c1-4249-a89f-ba7931d5368e.png?v=1753880356',
  },
];

const HowToUseSection = () => {
  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  return (
    <div className="py-20 md:py-40 bg-white">
      <div className="max-w-[1560px] mx-auto px-5 md:px-20">
        <h2 className="text-4xl md:text-[48px] text-center font-georgia capitalize w-full md:w-[40%] mx-auto mb-10 md:mb-16">
          How to use
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {howToUseData.map((item, index) => (
            <div key={index} className="relative overflow-hidden">
              <div
                className={`flex flex-col justify-end items-start h-[366px] md:h-[600px] overflow-hidden rounded-md transition-all duration-500 ease-in-out ${
                  activeCard === index ? 'active' : ''
                }`}
              >
                <img
                  className="absolute inset-0 w-full h-full object-cover z-0"
                  src={item.imageSrc}
                  alt={item.title}
                />
                
                {/* Collapsible content block */}
                <div
                  className={`absolute top-0 left-0 w-full h-full p-6 md:p-10 bg-[#DFCDB3] transform transition-transform duration-500 ease-in-out ${
                    activeCard === index ? 'translate-y-0' : 'translate-y-full'
                  }`}
                >
                  <p className="text-lg md:text-xl leading-relaxed text-[#11041E] font-proxima">
                    {item.content}
                  </p>
                </div>

                {/* Bottom wrapper */}
                <div className="relative z-10 w-full flex items-center justify-between p-6 md:p-8">
                  <h4 className={`text-xl md:text-2xl font-georgia font-medium transition-colors duration-500 ${
                    activeCard === index ? 'text-[#11041E]' : 'text-white'
                  }`}>
                    {item.title}
                  </h4>
                  <div
                    className={`flex-none w-12 h-12 rounded-full flex items-center justify-center bg-white border-2 transition-colors duration-500 cursor-pointer ${
                      activeCard === index ? 'border-gray-300' : 'border-white'
                    }`}
                    onClick={() => handleCardClick(index)}
                  >
                    <svg
                      className={`w-6 h-6 transition-transform duration-500 ${
                        activeCard === index ? 'rotate-45' : 'rotate-0'
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M5 12H19" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M12 5V19" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowToUseSection;