import React, { useState } from 'react';

const Details = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('pack_of_3');
  // New state to manage the single expanded section
  const [expandedSection, setExpandedSection] = useState(null);
  
  // New state for the coupon section
  const [coupon, setCoupon] = useState('Get for ₹630 with a coupon');

  const product = {
    title: 'Sunstalker Korea 3-1 Water Based Moisturiser | Serum | Sunscreen SPF50+++ Suncat D 50g',
    rating: 4.85,
    verifiedReviews: 328,
    originalPrice: 1399,
    currentPrice: 909.00,
    discount: '35%',
    description: 'Get glowing, hydrated skin with this 3-in-1 water gel that acts as a moisturizer, SPF 50+++ sunscreen, and serum all in one lightweight, non-greasy formula. It protects against UVA/UVB rays, supports skin barrier repair, and leaves no white cast. Dermatologist-recommended, suitable for all skin types, and perfect for daily AM use.',
    tags: ['Sun Protection', 'Hydration', 'Barrier repair'],
    variants: [
      { id: 'pack_of_1', label: '1 x 50ml', discount: '14% OFF', price: 1000 },
      { id: 'pack_of_2', label: '2 x 50ml', discount: '35% OFF', price: 909.00, isBestDeal: false },
      { id: 'pack_of_3', label: '3 x 50ml', discount: '52% OFF', price: 850, isBestDeal: true },
    ],
    features: [
      { icon: '☀️', title: 'UV Protection' },
      { icon: '💧', title: 'Hydration Power' },
      { icon: '✨', title: 'Skin Renewal' },
    ],
    customerAvatars: [
      'https://via.placeholder.com/40/FF5733/FFFFFF?text=C1',
      'https://via.placeholder.com/40/33FF57/FFFFFF?text=C2',
      'https://via.placeholder.com/40/3357FF/FFFFFF?text=C3',
      'https://via.placeholder.com/40/FF33DA/FFFFFF?text=C4',
      'https://via.placeholder.com/40/DAFF33/FFFFFF?text=C5',
      'https://via.placeholder.com/40/33DAFF/FFFFFF?text=C6',
    ],
    productInformation: {
      intro: `Sunstalker Korea 3-in-1 is a revolutionary water-gel formula that combines moisturizer, SPF 50+++, and serum to hydrate, protect, and nourish all skin types. Its Aquagel technology delivers hydration from within, offering a lightweight, non-greasy finish that absorbs quickly without leaving a white cast.`,
      unique: `Unlike oil-based moisturizers, Sunstalker hydrates deeply while protecting against UVA/UVB rays and free radicals. It reduces fine lines, prevents wrinkles, and soothes the skin with its serum-infused formula, leaving it soft, radiant, and`
    },
    benefits: [
      'Deep Layered Hydration Technology',
      'Reduces Wrinkles and Fine Lines',
      'Boosts Skin Barrier Function',
      'Long-Lasting 72-Hour Moisture',
      'Enhances Skin Elasticity and Glow',
      'Promotes Even Tone and Smoothness',
    ],
    ingredient: {
      name: 'Key Ingredients',
      image: 'https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278367_1_faa75e1e-c6aa-4c30-a37e-a78c8544f06b.png?v=1753883186',
      description: 'Our sunscreen is formulated with high-quality, dermatologically tested ingredients. It is powered by SunCat DE, a cutting-edge UVA/UVB filter, and enriched with Niacinamide and Glycerin to improve skin tone and ensure deep hydration without any greasiness or white residue.'
    },
    guarantee: 'Returns are accepted within 7 days of delivery. Contact us via Instagram, email, or WhatsApp to arrange a reverse pickup. Once we receive and verify the item, your refund will be processed.'
  };

  const handleQuantityChange = (type) => {
    if (type === 'increment') {
      setQuantity(prevQuantity => prevQuantity + 1);
    } else if (type === 'decrement' && quantity > 1) {
      setQuantity(prevQuantity => prevQuantity - 1);
    }
  };

  const handleAddToCart = () => {
    alert(`Added ${quantity} of ${product.title} (Variant: ${selectedVariant}) to cart.`);
    // You would add your actual cart logic here.
  };

  const handleBuyNow = () => {
    alert(`Buying ${quantity} of ${product.title} (Variant: ${selectedVariant}) now.`);
    // You would add your actual immediate purchase logic here.
  };

  // Function to apply coupon and show alert
  const handleCouponApply = () => {
    alert('Coupon applied successfully! Redirecting to checkout...');
  };

  // The ExpandableSection component is now a self-contained accordion item
  const ExpandableSection = ({ title, children }) => {
    const isExpanded = expandedSection === title;

    const toggleSection = () => {
      setExpandedSection(isExpanded ? null : title);
    };

    return (
      <div className="border-b border-gray-200 py-4">
        <button
          className="flex justify-between items-center w-full text-lg font-semibold text-gray-800 focus:outline-none"
          onClick={toggleSection}
        >
          <span>{title}</span>
          <span>{isExpanded ? '—' : '+'}</span>
        </button>
        {isExpanded && (
          <div className="mt-3 text-gray-600 leading-relaxed">
            {children}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl lg:max-w-4xl">
      <div className="mb-8">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {product.tags.map(tag => (
            <span key={tag} className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-700">
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h1>
        <p className="text-gray-500 mb-4 font-normal text-base">For all skin types</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <span className="flex text-yellow-500 text-lg">
            {'★'.repeat(Math.floor(product.rating))}
            {'☆'.repeat(5 - Math.floor(product.rating))}
          </span>
          <span className="text-gray-700 font-bold">{product.rating}</span>
          <span className="text-gray-500">| ({product.verifiedReviews} Verified Reviews)</span>
          <span className="ml-2 text-blue-500">✔️</span>
        </div>

        {/* Price and Quantity on the same line */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          {/* Price Section */}
          <div className="mb-4 md:mb-0">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gray-900">₹{product.currentPrice.toFixed(2)}</span>
              <span className="text-sm line-through text-gray-500">₹{product.originalPrice}</span>
              <span className="text-green-600 font-semibold">{product.discount} off</span>
            </div>
            <p className="text-sm text-gray-500">Inclusive of all taxes</p>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center border border-gray-300 rounded-md">
            <button
              onClick={() => handleQuantityChange('decrement')}
              className="px-4 py-2 text-gray-600"
            >
              -
            </button>
            <span className="w-12 text-center border-x border-gray-300 py-2">{quantity}</span>
            <button
              onClick={() => handleQuantityChange('increment')}
              className="px-4 py-2 text-gray-600"
            >
              +
            </button>
          </div>
        </div>

        {/* Coupon Section (New) */}
        <div 
          onClick={handleCouponApply}
          className="flex items-center justify-between p-4 mb-6 rounded-lg bg-[#F3F1ED] cursor-pointer"
        >
          <span className="text-sm font-semibold">{coupon}</span>
          <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </div>


        {/* Variant Selection */}
        <div className="mb-6">
          <p className="text-base font-medium text-gray-700 mb-2">Variant: <span className="font-bold">Pack of {selectedVariant === 'pack_of_1' ? '1' : selectedVariant === 'pack_of_2' ? '2' : '3'}</span></p>
          <div className="flex flex-wrap gap-4">
            {product.variants.map(variant => (
              <button
                key={variant.id}
                onClick={() => setSelectedVariant(variant.id)}
                className={`
                  flex-1 min-w-[120px] relative px-4 py-3 rounded-lg border-2
                  ${selectedVariant === variant.id ? 'border-indigo-500' : 'border-gray-300 hover:border-gray-400'}
                  transition-colors duration-200
                `}
              >
                <span className="block font-medium text-gray-800">{variant.label}</span>
                <span className="block text-sm text-green-600 font-semibold">{variant.discount}</span>
                {variant.isBestDeal && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 text-xs font-bold text-white bg-indigo-500 rounded-full">
                    Best Deal
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Short Description */}
        <div className="flex justify-between items-center mb-6 p-3 text-sm font-semibold">
          <p>Get glowing, hydrated skin with this 3-in-1 water gel that acts as a moisturizer,
            SPF 50+++ sunscreen, and serum all in one lightweight, 
            non-greasy formula. It protects against UVA/UVB rays, supports skin barrier repair, 
            and leaves no white cast. Dermatologist-recommended, 
            suitable for all skin types, and perfect for daily AM use.</p>
        </div>

        {/* Features */}     
        <div className="flex justify-between items-center mb-6">     

        {product.features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="text-3xl mb-2">{feature.icon}</div>
            <span className="text-sm font-medium">{feature.title}</span>
          </div>
        ))}
        </div>

        {/* Action Buttons: Add to Cart & Buy Now */}
        <div className="flex flex-col gap-4 mb-8">
          <button
            onClick={handleAddToCart}
            className="w-full py-3 px-6 text-lg font-bold text-white bg-black rounded-md hover:bg-gray-800 transition-colors duration-200"
          >
            Add To Cart
          </button>
          <button
            onClick={handleBuyNow}
            className="w-full py-3 px-6 text-lg font-bold text-black border-2 border-black rounded-md hover:bg-gray-100 transition-colors duration-200"
          >
            Buy It Now
          </button>
        </div>

        {/* Payment Options */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-8">
          <img src="https://cdn.shopify.com/s/files/1/0693/2919/1187/files/Group_1171277298.png?v=1736316015" alt="BHIM" className="h-6" />
        </div>

        {/* Expandable Sections (Accordion) */}
        <div className="border-t border-gray-200 pt-4">
          <ExpandableSection title="Product Information">
            <h3 className="text-md font-bold mb-2">What is Sunstalker Korea 3-in-1?</h3>
            <p className="mb-4">{product.productInformation.intro}</p>
            <h3 className="text-md font-bold mb-2">What Makes It Unique?</h3>
            <p>{product.productInformation.unique}</p>
          </ExpandableSection>

          <ExpandableSection title="Benefits">
            <ul className="list-disc list-inside space-y-2">
              {product.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </ExpandableSection>

          <ExpandableSection title="Application">
            <p>WHEN TO APPLY – AM QUANTITY – Two finger lengths <br />
              SUITABLE FOR – All Skin Types <br />
              TARGETS – UVA/UVB Protection | Fine Lines | Hydration | Skin Barrier Repair</p>
          </ExpandableSection>

          <ExpandableSection title="Key Ingredients">
            <div className="flex flex-col items-center gap-4 text-center">
              <img
                src={product.ingredient.image}
                alt={product.ingredient.name}
                className="w-48 sm:w-64 h-auto object-contain mb-2 rounded-lg"
              />
              <p className="text-gray-600 mt-1">{product.ingredient.description}</p>
            </div>
          </ExpandableSection>

          <ExpandableSection title="Certifications">
            <p>Details about product certifications...</p>
          </ExpandableSection>
          
          <ExpandableSection title="7 Days Money Back Guarantee">
            <p className='flex justify-items-start'>
              Returns are accepted within 7 days of delivery. Contact us via Instagram, email, or WhatsApp to arrange a reverse pickup.
              Once we receive and verify the item, your refund will be processed.
            </p>
          </ExpandableSection>
        </div>
      </div>
    </div>
  );
};

export default Details;<q></q>