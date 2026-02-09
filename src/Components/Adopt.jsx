import React from 'react'
import Cards from './Cards.jsx'
import Button from './Button.jsx'
import adoptData from "../Data/Adoptdata.js";

const Adopt = () => {
  return (
    <div id='adopt'className='scroll-mt-24'>
        <div className="adopt-container min-h-screen w-full bg-white mb-10">
            <h2 className='text-center py-8 lg:text-5xl text-3xl'>ADOPT YOUR BUDDY</h2>
            <div className="adopt-card-container flex flex-wrap gap-9 items-center justify-center">
                {adoptData.map((animal)=>(
                    <Cards
                    key={animal.id}
                    img={animal.img}
                    heading={`Name: ${animal.name}`}
                    caption={animal.description}
                    buttonName="Adopt Now"
                    />
                ))}
                
                
            </div>
        </div>
    </div>
  )
}

export default Adopt