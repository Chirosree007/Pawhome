import React from 'react'
import { MdCall } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa6";
import { BiLogoGmail } from "react-icons/bi";
import { FaLocationDot } from "react-icons/fa6";
const Contact = () => {
  return (
    <div className='wrapper flex flex-col lg:flex-row w-full min-h-screen bg-zinc-950  text-gray-300 scroll-mt-24 'id='contact'>
        <div className="contact-text w-full lg:w-3/5 flex flex-col px-20 lg:px-36 justify-center">
            <h3 className='text-2xl lg:text-5xl mb-2 lg:mb-6 font-bold'>Contact Us</h3>
            <h4 className='text-xl lg:text-3xl mb-2 lg:mb-6 font-semibold '>Because every call for help can save a life.</h4>
            <p className='text-md lg:text-xl font-semibold text-red-600 mb-2'>For urgent rescue cases, please call or WhatsApp us directly . Our team prioritizes emergency situations and responds as quickly as possible.</p>
            <p className='flex items-center gap-2 text-md lg:text-xl mb-2 lg:mb-6'><MdCall className='text-green-600'/> or <FaWhatsapp className='text-green-600'/> +91 XXXXXXXXXX (Available 24*7)</p>
            <h3 className='text-xl lg:text-3xl font-semibold mb-2 lg:mb-6'>Want to help beyond adoption?</h3>
            <p className='text-md lg:text-xl mb-2 lg:mb-4'>You can support PawHome by donation, volunteering, fostering, spreading awareness, or helping with medical care. Reach out — every small effort matters.</p>
            <p className='flex items-center gap-2 text-md lg:text-xl mb-2'><BiLogoGmail />abcdxyz1234@gmail.com</p>
            <p className='flex items-center gap-2 text-md lg:text-xl mb-2'><FaLocationDot/>KolKata, India</p>
            <p className='text-md lg:text-xl'>(We rescue and support animals across nearby areas)</p>
        </div>
        <div className="contact-pic h-full lg:w-2/5 w-full">
            <div className="pic1 lg:h-2/4  w-full">
                <img src="https://images.pexels.com/photos/8075319/pexels-photo-8075319.jpeg" alt="contact" className=' h-full w-full object-cover object-center' />
            </div>
            <div className="pic1 h-2/4 w-full">
                <img src="https://images.pexels.com/photos/1350590/pexels-photo-1350590.jpeg" alt="contact" className=' h-full object-cover object-center' />
            </div>
            
        </div>
    </div>
  )
}

export default Contact