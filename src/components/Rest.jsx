import React, { useEffect, useState } from 'react'

import Card from './Card';

export default function Rest({toggle}) {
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
    <div  className={`max-w-[1200px] mx-auto items-center  ${toggle ? 'hidden' : 'block'} `}>
            <div className='flex justify-between items-center'>
                <div className='text-[25px] font-bold'>Restaurants with online food delivery in Vijayawada</div>
                <div className='flex'>
                   
                </div>
            </div>
           
            <div 
            className =' gap-5  overflow-hidden duration-500 grid grid-cols-4'>
                {
                    data.map(
                        (d,i) => {
                            return <Card {...d} toggle={toggle} key={i}/>

                        }
                    )
                }
                
                


            </div>
            <hr className='my-4 border-[1px]'></hr>
            </div>
          
    
        
          
        
  )
}