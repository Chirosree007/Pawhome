import React from 'react'
import Button from './Button'
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6"
import { FaYoutube } from "react-icons/fa";
const Home = () => {
  const goToAdopt = () => {
    const adoptSection = document.getElementById("adopt");
    adoptSection?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
        <div className="hero flex flex-col-reverse md:flex-row items-center justify-center gap-5  h-[calc(100vh-5rem)] bg-zinc-900 text-white"id='home'>
            <div className="hero-text h-3/4 w-1/3 flex flex-col items-start justify-center">
              <h1 className='text-3xl md:text-5xl font-extrabold mb-4 lg:mb-7'>Every Paw Deservs a Home</h1>
              <p className='text-2xl  md:text-3xl font-bold mb-4 lg:mb-7'>Because love has no breed.</p>
              <button 
              onClick={goToAdopt}
              className='text:xl md:text-3xl font-medium px-4 py-3 rounded-2xl bg-orange-700 shadow-md shadow-orange-500/50'>Adopt Now</button>
              <div className="socialmedia-icons w-48 flex items-center justify-start md:items-center md:justify-center md:gap-6 gap-2 mt-5">
                <FaFacebook  className='text-orange-400 text:sm mb-5 md:text-xl mx-2'/>
                <FaInstagram className='text-orange-400 text:sm mb-5 md:text-xl mx-2' />
                <FaYoutube  className='text-orange-400 text:sm mb-5 md:text-xl mx-2' />
                
              </div>
            </div>
            <div className="hero-pic h-2/5 w-3/4 md:h-3/4 md:w-2/4 bg-neutral-50 ">
            <img src="https://images.pexels.com/photos/30400590/pexels-photo-30400590.jpeg" alt=""  className='h-full w-full object-cover object-center'/>
            </div>
        </div>
    </div>
  )
}

export default Home