import React, { useEffect, useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import Cards from './Cards';

export default function TopRest({ toggle }) {
  const [slide, setSlide] = useState(0);
  const [data, setData] = useState([]);

  const fetchTopRestaurants = async () => {
    try {
      const response = await fetch('https://vivek11004.github.io/nandhuuu/restaurantChains.json');
      const apiData = await response.json();
      setData(apiData);
    } catch (error) {
      console.error('Error fetching top restaurants:', error);
    }
  };

  useEffect(() => {
    fetchTopRestaurants();
  }, []);

  const nextSlide = () => {
    if (data.length - 3 === slide) return false; {
      setSlide(prevSlide => prevSlide + 1);
    }
  };
  
  const prevSlide = () => {
    if (slide > 0) {
      setSlide(prevSlide => prevSlide - 1);
    }
  };

  return (
    <div className={`max-w-[1200px] mx-auto items-center ${toggle ? 'hidden' : 'block'}`}>
      <div className='flex justify-between items-center'>
        <div className='text-[25px] font-bold'>Top restaurant chains in Vijayawada</div>
        <div className='flex'>
          <div className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 flex justify-center items-center cursor-pointer' onClick={prevSlide}><FaArrowLeft /></div>
          <div className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 flex justify-center items-center cursor-pointer' onClick={nextSlide}><FaArrowRight /></div>
        </div>
      </div>

      <div className={`flex gap-5 overflow-hidden duration-500 ${toggle ? 'hidden' : 'block'}`}>
        {data.map((d, i) => (
          <Cards key={i} slide={slide} toggle={toggle} {...d} />
        ))}
      </div>
       
      <hr className='my-4 border-[1px]' />
    </div>
  );
}
