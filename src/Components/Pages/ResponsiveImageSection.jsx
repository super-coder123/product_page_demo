import React from 'react';

const ResponsiveImageSection = () => {
  return (
    <div>
      {/* Image 1 Section */}
      <div className="max-w-[1560px] mx-auto px-5">
        <img
          className="hidden md:block w-full h-auto"
          src="https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278384_28919959-0c58-44d8-9800-ea9e192fbe96.png?v=1753880170&width=1600"
          srcSet="
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278384_28919959-0c58-44d8-9800-ea9e192fbe96.png?v=1753880170&width=768 768w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278384_28919959-0c58-44d8-9800-ea9e192fbe96.png?v=1753880170&width=1200 1200w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278384_28919959-0c58-44d8-9800-ea9e192fbe96.png?v=1753880170&width=1600 1600w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278384_28919959-0c58-44d8-9800-ea9e192fbe96.png?v=1753880170&width=2000 2000w
          "
          sizes="(min-width: 1024px) 100vw, 1024px"
          alt="Desktop promotional image 1"
          loading="lazy"
          fetchpriority="low"
        />
        <img
          className="md:hidden w-full h-auto"
          src="https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278370_cd515c35-8c39-4110-92d3-1109c79f128e.png?v=1753880169&width=750"
          srcSet="
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278370_cd515c35-8c39-4110-92d3-1109c79f128e.png?v=1753880169&width=375 375w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278370_cd515c35-8c39-4110-92d3-1109c79f128e.png?v=1753880169&width=750 750w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278370_cd515c35-8c39-4110-92d3-1109c79f128e.png?v=1753880169&width=1100 1100w
          "
          sizes="(max-width: 768px) 100vw, 768px"
          alt="Mobile promotional image 1"
          loading="lazy"
          fetchpriority="low"
        />
      </div>

      {/* Image 2 Section */}
      <div className="max-w-[1560px] mx-auto px-5">
        <img
          className="hidden md:block w-full h-auto"
          src="https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_1171278007_b5c9ff2b-f06c-4d34-a7e6-6e08f9669b32.png?v=1753880219&width=1600"
          srcSet="
            https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_1171278007_b5c9ff2b-f06c-4d34-a7e6-6e08f9669b32.png?v=1753880219&width=768 768w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_1171278007_b5c9ff2b-f06c-4d34-a7e6-6e08f9669b32.png?v=1753880219&width=1200 1200w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_1171278007_b5c9ff2b-f06c-4d34-a7e6-6e08f9669b32.png?v=1753880219&width=1600 1600w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Frame_1171278007_b5c9ff2b-f06c-4d34-a7e6-6e08f9669b32.png?v=1753880219&width=2000 2000w
          "
          sizes="(min-width: 1024px) 100vw, 1024px"
          alt="Desktop promotional image 2"
          loading="lazy"
          fetchpriority="low"
        />
        <img
          className="md:hidden w-full h-auto"
          src="https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278167_1_a11944b6-c00d-4d56-848b-0c940162622e.png?v=1753880218&width=750"
          srcSet="
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278167_1_a11944b6-c00d-4d56-848b-0c940162622e.png?v=1753880218&width=375 375w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278167_1_a11944b6-c00d-4d56-848b-0c940162622e.png?v=1753880218&width=750 750w,
            https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278167_1_a11944b6-c00d-4d56-848b-0c940162622e.png?v=1753880218&width=1100 1100w
          "
          sizes="(max-width: 768px) 100vw, 768px"
          alt="Mobile promotional image 2"
          loading="lazy"
          fetchpriority="low"
        />
      </div>
    </div>
  );
};

export default ResponsiveImageSection;