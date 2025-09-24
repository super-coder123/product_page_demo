import React from 'react';

const ingredients = [
  {
    name: 'Claire Blanche-II',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/image_4_d8670f25-8815-4145-8e63-5c148eee8496.png?v=1753879859',
    description: 'A scientifically advanced brightening complex that suppresses melanin synthesis by inhibiting tyrosinase activity, effectively reducing dark spots and promoting an even, radiant complexion.',
  },
  {
    name: 'Niacinamide',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/image_2_94cd8678-f9cb-4e80-a00f-fe0be55d5589.png?v=1736426175',
    description: 'AMINOPROPYL L-ASCORBYL PHOSPHATE or Vitamin C is a potent antioxidant known for reducing inflammation, improving skin elasticity, and minimizing pore size, leaving skin radiant and smooth.',
  },
  {
    name: 'Suncat-D',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/image_6_2062a3d9-34ae-418b-9fed-96c29cce2dc6.png?v=1754823532',
    description: 'Encapsulated sun filters provide long-lasting, broad-spectrum UVA/UVB protection. Its stability and water-resistant formula safeguard skin from sun damage and premature aging.',
  },
  {
    name: 'Hyaluronic Acid',
    imageSrc: 'https://www.skincarepersonaltouch.com/cdn/shop/files/image_7_3d7deceb-0dc9-4170-b212-febe029c18bd.png?v=1753880110',
    description: 'Hyaluronic Acid is a powerful humectant that attracts and retains moisture in the skin, promoting hydration, plumpness, and reducing the appearance of fine lines.',
  },
];

// Duplicate the ingredients array to create a total of 8 cards
const allIngredients = [...ingredients, ...ingredients];

const TestingSec = () => {
  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-[140rem] mx-auto px-5 lg:px-20">
        {/* Hide scrollbar CSS */}
        <style>
          {`
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .no-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}
        </style>
        {/* Desktop Layout */}
        <div className="hidden md:flex justify-between max-h-[90vh] py-20 pr-12">
          {/* Title Column */}
          <div className="w-[35%] flex-shrink-0 pt-20">
            <h2 className="text-5xl font-georgia font-normal text-gray-900 leading-tight">
              Our clinically tested ingredients
            </h2>
          </div>
          {/* Scrolling Content Column */}
          <div className="w-[60%] flex overflow-x-scroll no-scrollbar md:flex-row md:flex-wrap md:justify-between md:overflow-x-hidden md:overflow-y-scroll md:max-h-[90vh] md:pr-4">
            <div className="w-full md:w-[48%] flex-shrink-0 flex flex-col gap-4">
              {allIngredients.slice(0, 4).map((ingredient, index) => (
                <div key={index} className="bg-white p-6 md:p-8 rounded-none shadow-md">
                  <img
                    src={ingredient.imageSrc}
                    alt={ingredient.name}
                    className="w-24 h-24 object-contain mb-4"
                  />
                  <h4 className="text-xl font-semibold mt-0 mb-2">{ingredient.name}</h4>
                  <p className="text-sm font-light text-gray-600 leading-relaxed opacity-70">
                    {ingredient.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full md:w-[48%] flex-shrink-0 flex flex-col gap-4 mt-8 md:mt-48">
              {allIngredients.slice(4, 8).map((ingredient, index) => (
                <div key={index + 4} className="bg-white p-6 md:p-8 rounded-none shadow-md">
                  <img
                    src={ingredient.imageSrc}
                    alt={ingredient.name}
                    className="w-24 h-24 object-contain mb-4"
                  />
                  <h4 className="text-xl font-semibold mt-0 mb-2">{ingredient.name}</h4>
                  <p className="text-sm font-light text-gray-600 leading-relaxed opacity-70">
                    {ingredient.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex flex-col md:hidden pt-12">
          <h2 className="text-3xl font-georgia font-normal text-gray-900 text-left mb-8">
            Our clinically tested ingredients
          </h2>
          <div className="flex overflow-x-scroll gap-4 pb-4 no-scrollbar">
            {allIngredients.map((ingredient, index) => (
              <div key={index} className="flex-shrink-0 w-64 snap-start">
                <div className="bg-white p-6 rounded-none shadow-md h-full flex flex-col">
                  <img
                    src={ingredient.imageSrc}
                    alt={ingredient.name}
                    className="w-24 h-24 object-contain mb-4"
                  />
                  <h4 className="text-xl font-semibold mt-4 mb-2">{ingredient.name}</h4>
                  <p className="text-sm font-light text-gray-600 leading-relaxed opacity-70">
                    {ingredient.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestingSec;