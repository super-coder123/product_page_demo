import React from 'react';
import Navbar from '../Pages/Navbar';
import Image from '../MainSection/Image';
import Details from '../MainSection/Details';
import Story from '../MainSection/Story';

const Page = () => {
  return (
    <div>
      <Navbar />

      <div className='container mx-auto py-5 px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 h-vh'>
          {/* The image container uses sticky positioning */}
          <div className='lg:col-span-1 sticky top-0 h-full'>
            <Image />
          </div>
          
          {/* The details container scrolls normally */}
          <div className='lg:col-span-1 h-full overflow-y-scroll'>
            <Details />
          </div>
        </div>
      </div>

      <Story/>

    </div>
  );
};

export default Page;