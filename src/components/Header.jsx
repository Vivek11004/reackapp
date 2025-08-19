import React, { useState } from 'react'
import { RxCaretDown, RxCountdownTimer } from "react-icons/rx";
import { IoIosSearch } from "react-icons/io";
import { CiDiscount1 } from "react-icons/ci";
import { IoCloseOutline, IoHelpBuoyOutline } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import { BsCart } from "react-icons/bs";
import { Input } from 'postcss';
import { MdMyLocation } from 'react-icons/md';

export default function Header() {
    const [toggle,setToggle]=useState(false);
    const showSideMenu = () => {
        setToggle(true);
        document.body.classList.add('overflow-hidden');
    }
    const hideSideMenu = () =>{
        setToggle(false);
        document.body.classList.remove('overflow-hidden');


    }
    const links = [
     {
        icons:<IoIosSearch />,
        name:"Search"
    },
    {
        icons:<CiDiscount1 />,
        name:"Offers",
        sup:"New"
    },
    {
        icons:<IoHelpBuoyOutline />,
        name:"Help"
    },
    {
    icons:<FaRegUser />,
    name:"Sign in"
},
{
    icons:<BsCart />,
    name:"Cart"
}
]


  return (
    <>
    <div className='black-overlay w-full h-full fixed duration-500 ' onClick={hideSideMenu} style={{
        opacity: toggle ? 1 : 0, 
        visibility: toggle ? "visible" : "hidden",
        zIndex :999999999,
        overflow:"none"
    
    }}>
        <div 

        onClick={(e) => {
            e.stopPropagation();
        }} className='w-[500px] bg-white h-full absolute  duration-[600ms] '
        
        style={{
            left: toggle ? '0%' :'-100%'
        }}>
            <IoCloseOutline fontSize={30} className='ml-[50px] mt-[50px] cursor-pointer ' onClick={hideSideMenu} />
            <input class='flex items-center text-black ml-[50px] mt-[100px] h-[50px] text-[1.5rem] w-[400px] px-[40px] shadow-md' type="text" name="" placeholder="Search for area, street name.." ></input>
            <div className='bg-white flex  mt-[20px] w-[400px] h-[100px] px-[0px]  shadow-md ml-[50px] font-bold '>
         <span>   <MdMyLocation fontSize={20} opacity={70} className='flex  justify-center ml-[40px] mt-[20px] cursor-pointer text-opacity-30 ' /></span> 
 <h1 className='ml-[10px] mt-[20px] font-sans cursor-pointer  hover:text-[#fc8019]'> Get current location <br/> <span  className='text-black text-opacity-30 font-sans cursor-pointer text-[13px]'>using Gps</span></h1>

            </div>
            <div className='bg-white flex  mt-[20px] w-[400px] h-[150px] px-[0px]  shadow-md ml-[50px] font-bold '>
            <div className=' ml-[80px] text-black text-[13px] text-opacity-30 '>Recent searches</div> 
            <div>
         <span>   <RxCountdownTimer fontSize={20} opacity={70} className='flex  justify-center ml-[-130px] mt-[60px] cursor-pointer text-opacity-30 ' /></span>

 <h1 className='ml-[-100px] mt-[-20px] font-sans cursor-pointer '><span className=' top-[40pxs] font-sans cursor-pointer  hover:text-[#fc8019]  too'>Vijayawada </span><br/> <span  className='text-black text-opacity-30 font-sans cursor-pointer text-[13px]'>using Gps</span></h1>
 </div>

            </div>


        </div>
    </div>
    <header className='p-[15px] shadow-xl text-[#686b78] sticky top-0 bg-white z-[9999]'>
   <div className='max-w-[ 1200px] mx-auto flex items-center' >
    <div className='w-[100px]'>
        <img src="images/sw.png" className='w-full' alt="" />
    </div>
    <div className=''>
       <span className='font-bold border-b-[3px] border-[black] hover:text-[#fc8019] cursor-pointer'>Vijayawada</span>Andhrapradesh,India<RxCaretDown fontSize={25} className=' inline text-[#fc8019] cursor-pointer'  onClick={showSideMenu}/>
    </div>
    <nav className=' flex list-none gap-10 ml-auto text-[18px] font-semibold'>

        {
            links.map(
                (link,index) => {
                    return <li key={index} className='flex  hover:text-[#fc8019] items-center gap-2 cursor-pointer'>
                   {link.icons}
                   {link.name}
                  <sup className='text-[#fc8019]'>{link.sup}</sup>
                    </li>
                    
                }
            )
        }
    </nav>
   </div>
    </header>
    </>
  )
}
