import React, { useCallback, useEffect, useState } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'


import Cards from './Cards';

export default function TopRest() {
    const [data,setData] = useState([]);

    const fetchTopRestaurent = async () =>{
    const response = await fetch('https://vivek11004.github.io/nandhuuu/restaurantChains.json')
    const apiData = await  response.json();
    setData(apiData);
    }

    useEffect (
        () => {
         
            fetchTopRestaurent();
             
        }, []
    )
  return (
    <div  className='max-w-[1200px] mx-auto items-center  '>
            <div className='flex justify-between items-center'>
                <div className='text-[25px] font-bold'>Top restaurant chains in Hyderabad</div>
                <div className='flex'>
                    <div className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 flex justify-center items-center'><FaArrowLeft/></div>
                    <div className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 flex justify-center items-center'><FaArrowRight/></div>
                </div>
            </div>
           
            <div 
            className ='flex gap-5  overflow-hidden duration-500'>
                {
                    data.map(
                        (d,i) => {
                            return <Cards {...d} key={i}/>

                        }
                    )
                }
                
                


            </div>
            <hr className='my-4 border-[1px]'></hr>
            </div>
          
    
        
          
        
  )
}
