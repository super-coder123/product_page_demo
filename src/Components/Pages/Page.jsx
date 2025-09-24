import React from 'react';
import Navbar from '../Pages/Navbar';
import Image from '../MainSection/Image';
import Details from '../MainSection/Details';
import Story from '../MainSection/Story';
import TestingSec from '../Pages/Testingsec';
import ResponsiveImageSection from '../Pages/ResponsiveImageSection';
import HowToUseSection from '../Pages/HowToUseSection';
import PrecautionMarquee from '../Pages/PrecautionMarquee';
import CelebrityReviews from '../Pages/CelebrityReviews';
import IconsBanner from '../Pages/IconsBanner';
import CustomerReviewsWidget from '../Pages/CustomerReviewsWidget';
import FAQ from '../Pages/FAQ';
import WhyLoveSection from '../Pages/WhyLoveSection';
import Footer from '../Pages/Footer';

const Page = () => {
  return (
    <div>
      <Navbar />

      <div className='container mx-auto py-5 px-4'>
        {/* Use flex-col on mobile, grid on large screens. Add z-index to fix layering issue. */}
        <div className='flex flex-col lg:grid lg:grid-cols-2 gap-8 relative z-10'>
          
          {/* Image Section - The sticky behavior is now limited to large screens */}
          <div className='lg:col-span-1 lg:sticky top-0 min-h-3/4 lg:h-screen'>
            <Image />
          </div>
          
          {/* Details Section */}
          <div className='lg:col-span-1'>
            <Details />
          </div>
        </div>
      </div>

      <Story/>
      
      <div className='container my-5 p-5'>
        <img src="https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278360_dec7cd59-441e-4752-83a7-6292a703ca8f.png?v=1753879562&width=2000"
          alt="story" />
      </div>

      <div className='container my-5 p-5'>
        <img src="https://www.skincarepersonaltouch.com/cdn/shop/files/Group_1171278372_9a2bf591-5b8e-4437-85e8-06884a9fa104.png?v=1753879692&width=2000"
          alt="story" />
      </div>
    
      {/* Add TestingSec component here */}
      <TestingSec />
       
      <ResponsiveImageSection />
      <HowToUseSection />
      <PrecautionMarquee/>
      <CelebrityReviews/>
      <IconsBanner/>
      <CustomerReviewsWidget/>
      <FAQ  />
      <WhyLoveSection   />
      <Footer/>

    </div>
  );
};

export default Page;