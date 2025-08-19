import React, { useState, useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa6';

const JsonData = () => {
  const [slide, setSlide] = useState(0);

  
  const [data, setData] = useState([]);
  


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://vivek11004.github.io/vivek/vivek.json');
        if (!response.ok) {
          throw new Error('Network response was not ok.');
        }
        const jsonData = await response.json();
        setData(jsonData.images);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures useEffect runs only on mount
const nextSlide = () =>{
  console.log(data.length);
  console.log(slide + 3);
  if(data.length-8 == slide) return false;  
  
  setSlide(slide + 3)

}
const prevSlide = () =>{

  setSlide(slide - 3)

}

  return (
<div className='max-w-[1200px] mx-auto  items-center'>
  <div className='flex justify-between items-center'> 
  <div className='text-[25px] font-bold'>what's on your mind?</div>
  <div className='flex'>
   <div className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 flex justify-center items-center cursor-pointer'onClick={prevSlide} > <FaArrowLeft /></div>
   <div className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 flex justify-center items-center cursor-pointer' onClick={nextSlide}><FaArrowRight /></div>
  </div>
  </div>
    <div className='flex overflow-hidden'>
      
      
        {data.map((category, index) => (
          <div style={{
            transform: `translateX(-${slide * 100}%)`
          }}
          key={index} className='w-[150px] shrink-0 duration-500' >
        
            <img src={category.image} alt={category.name}  />
           
            </div>
            
        ))}
      
    </div>
    <hr className='my-6 border-[1px]'></hr>
    </div>
    
    
  );
}

export default JsonData;