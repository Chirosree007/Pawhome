import React from 'react'
import Cards from './Cards'
import Button from './Button'


const About = () => {
  return (
    <div className='about-container min-h-screen w-full bg-orange-300 flex flex-col lg:flex-row scroll-mt-24'id='about'>
        <div className="about-work lg:w-1/2 w-full lg:min-h-screen flex flex-col items-center justify-center bg-orange-300">
            <h2 className='text-xl lg:text-5xl font-bold text-orange-700 text-center '>How We Work</h2>
            <p className='text-center text-md lg:text-2xl lg:w-1/2 w-full lg:my-5 my-3 font-sans font-semibold'>At PawHome, we rescue injured, abandoned, and voiceless street animals with compassion and care. From medical treatment and vaccinations to basic training, we prepare them for a safe, loving forever home.</p>
            <div className="cards-container flex flex-col lg:flex-row lg:flex-wrap gap-2 items-center justify-center lg:my-7 my-4">
            <Cards 
            img={"https://images.pexels.com/photos/11158655/pexels-photo-11158655.jpeg"}
            heading={"1. Animal Rescue"}
            caption={"We go on quests to rescue and recover any dog or cat who needs help."}
            buttonName={"Report Rescue"}
            
            />
            <Cards 
            img={"https://images.pexels.com/photos/6131543/pexels-photo-6131543.jpeg"}
            heading={"2. Veternary Service"}
            caption={"We provide free veterinary treatment to strays, rescues, and pets."}
            buttonName={"Get Treatment"}
            />
            <Cards 
            img={"https://images.pexels.com/photos/33214705/pexels-photo-33214705.jpeg"}
            heading={"3. Adoption"}
            caption={"We help our rescues find their forever sweet homes and loving family."}
            buttonName={"Adopt"}
            />
            </div>
            

        </div>
        <div className="about-adoption lg:w-1/2 w-full lg:min-h-screen flex flex-col items-center justify-center bg-orange-300">
          
          <h2 className='text-center lg:text-5xl text-xl text-orange-900 font-bold'>WHY TO ADOPT </h2>
          <h2 className='text-center lg:text-5xl text-xl text-orange-900 font-bold'>A STREET ANIMAL</h2>
          
          
          <div className="img-container flex flex-col lg:flex-row items-center justify-center lg:gap-5 gap-1 lg:my-7 my-3 rounded-2xl ">
            <div className="stray-img1 lg:h-80 h-64 lg:w-96 w-60  bg-sky-300 rounded-2xl">
              <img src="https://images.pexels.com/photos/14485503/pexels-photo-14485503.jpeg" alt="" className='h-full w-full object-cover object-center rounded-2xl' />
            </div>
            <div className="stray-img2 lg:h-80 h-64 lg:w-96 w-60 bg-blue-600 rounded-2xl">
              <img src="https://images.pexels.com/photos/12631184/pexels-photo-12631184.jpeg" alt="" className='h-full w-full object-cover object-center rounded-2xl' />
              </div>
          </div>
          <p className='text-center lg:text-2xl text-md font-semibold font-sans lg:w-1/2 w-full'>By choosing to adopt a street animal, you give a second chance to a life that truly needs it. Unlike many commercial breeding centers driven by profit, rescued animals are saved from neglect, repeated breeding, and abandonment. Adoption is an act of compassion that values life over business.</p>
        </div>
        
    </div>
  )
}

export default About