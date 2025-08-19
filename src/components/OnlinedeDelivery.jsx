import React, { useEffect, useState } from 'react'

import Card from './Card';


export default function OnlinedeDelivery() {
    const [data, setData] = useState([]);

    const fetchTopRestaurent = async () =>{
    const response = await fetch('https://vivek11004.github.io/nandhuuu/restaurantChains.json')
    const apiData = await  response.json();
    setData(apiData);
    }

    useEffect(
        () => {
         
            fetchTopRestaurent();
             
        }, []
    )
   
  return (
    <div className='max-w-[1200px] mx-auto items-center  '>
            <div className='flex justify-between items-center'>
                <div className='text-[25px] font-bold'>Restaurants with online food delivery in Hyderabad</div>
                
               </div>
               <div 
                className=' grid grid-cols-4 gap-3'>
                {
                    data.map(
                        (d,i)=>{
                            return <Card {...d} />

                        }
                    )
                }
              
               </div>
               </div>
   
  )
}
