import React from 'react'
import Button from './Button'

const Cards = ({img, heading, caption, buttonName}) => {
  return (
    <div>
        <div className="card lg:h-96 h-72 lg:w-72 w-64 bg-slate-950 shadow-xl rounded-xl hover:-translate-y-1 transition ease-in-out delay-150 hover:scale-105 cursor-pointer">
            <div className="card-pic h-1/2 w-full bg-sky-300 rounded-xl">
                <img src={img} alt="" className='object-cover object-center h-full w-full rounded-xl' />
            </div>
            <div className="card-desc h-1/2 w-full rounded-xl">
                <h4 className='lg:text-lg text-md text-center font-bold text-white'>{heading}</h4>
                <p className='lg:text-md text-sm text-white lg:px-5 px-2 mb-2 text-center lg:py-2'>{caption}</p>
                <div className="btn-container flex items-center justify-center">
                  <Button name={buttonName}/>
                </div>
                
               
            </div>
        </div>
    </div>
  )
}

export default Cards