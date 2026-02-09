import Button from "./Button"
import { useState } from "react";

import { RiMenuLine } from "react-icons/ri";
import { AiOutlineClose } from "react-icons/ai"

const Navbar = () => {
  const [isopen, setisopen] = useState(false)
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
    setisopen(false); // close mobile menu
  };
  return (
    <nav className="flex items-center justify-around w-full h-20  bg-white text-xl">
        <div className="logo">
            <h1><span className="text-4xl text-orange-700 font-semibold">P</span>awHome</h1>
        </div>
        <ul className="hidden lg:flex items-center justify-center gap-12 cursor-pointer">
          <li onClick={() => handleScroll("home")}>Home</li>
          <li onClick={() => handleScroll("about")}>How we work</li>
          <li onClick={() => handleScroll("adopt")}>Adopt</li>
          <li onClick={() => handleScroll("contact")}>Contact Us</li>
        </ul>
        <div className="btn-container hidden lg:flex items-center justify-center gap-5">
        <Button name={"Sign in"}/>
        <Button name={"Sign up"}/>
        </div>
        <div className="menu lg:hidden" onClick={()=>setisopen(!isopen)}>
          {isopen ? <AiOutlineClose /> : <RiMenuLine />}
        </div>
        {isopen && (
          <div className="side-menu absolute top-20 w-full bg-white shadow-md lg:hidden">
            <ul className="flex flex-col items-center gap-6 py-6"> 
              <li onClick={() => handleScroll("home")}>Home</li>
              <li onClick={() => handleScroll("about")}>How we work</li>
              <li onClick={() => handleScroll("adopt")}>Adopt</li>
              <li onClick={() => handleScroll("contact")}>Contact Us</li>
              <Button name={"Sign in"}/>
              <Button name={"Sign up"}/>
            </ul>
          </div>
        )}
        
    </nav>
  )
}

export default Navbar