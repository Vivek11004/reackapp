import React from 'react';

const Footer = () => {
  return (
    <footer className="bgc text-gray-300 py-3 w-full h-full flex">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <div className="mb-[400px] md:mb-0 "> 

          <h2 className="text-[25px] font-semibold  mt-[-100px] ml-[100px]">About Us</h2>
          <p className="text-sm ml-[100px]">Swiggy clone made by nandha.</p>
        </div>   
        <div className="mb-4 md:mb-0">
          <h2 className="text-[25px] font-semibold mb-2 texe font-[italic]">Company</h2>
          <ul className="text-sm">
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Home</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">About</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Menu</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Contact</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Careers</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Team</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Swiggy one</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Swiggy instmart</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Swiggy genie</a></li>
          </ul>
        </div>
        <div className="mb-4 md:mb-0">
          <h2 className="text-[25px] font-semibold mb-2 text-white font-[italic]">Contact us</h2>
          <ul className="text-sm">
            <li className="mb-1 text-[18px]"><a href="#" className="hover:text-gray-400">Help & support</a></li>
            <li className="mb-1 text-[18px]"><a href="#" className="hover:text-gray-400">Patner with us</a></li>
            <li className="mb-1 text-[18px]"><a href="#" className="hover:text-gray-400">Ride with us</a></li>
        
            <div className=''>
                <h2 className='text-lg font-bold mb-2 text-white mt-[23px] font-[italic]'>legal</h2>
            <li className="mb-1 text-[18px]"><a href="#" className="hover:text-gray-400">Terms & conditions</a></li>
            <li className="mb-1 text-[18px]"><a href="#" className="hover:text-gray-400">Cookie policy</a></li>
            <li className="mb-1 text-[18px]"><a href="#" className="hover:text-gray-400">Privacy policy</a></li>
            
    
            </div>
            
          </ul>
          
        </div>
        <div className="mb-4 md:mb-0">
          <h2 className="text-[25px] font-semibold mb-2 texe font-[italic]">We deliver To:</h2>
          <ul className="text-sm">
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Vijayawada</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Visakapatnam</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Kanchikacherla</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Guntru</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Hydharabad</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Bangulure</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Kerala</a></li>
            <li className="mb-2 text-[18px]"><a href="#" className="hover:text-gray-400">Tamil Nadu</a></li>
          
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-300 hover:text-gray-400">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                {}
              </svg>
            </a>
            <a href="#" className="text-gray-300 hover:text-gray-400">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                {/* Add your SVG icon for social media here */}
              </svg>
            </a>
            <a href="#" className="text-gray-300 hover:text-gray-400">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <image className='bg-[white]' href="" />

              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
