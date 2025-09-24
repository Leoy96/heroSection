import react from 'react'
import { useState } from 'react';
import { GiHamburgerMenu } from "react-icons/gi";
import { GiCancel } from "react-icons/gi";

const Navbar=()=>{

    const [isOpen, setIsOpen]=useState(false)

    const handleOpen=()=>{
        setIsOpen(prev=>!prev)
    }

    const handleClose=()=>{
        setIsOpen(false)
    }


    return(
        <div>
           <header>
                 <nav className='relative flex justify-between px-9 py-3 bg-blue-950 items-center '>
                {/* here is a div for my logo */}
                <div>
                    <a href="#" className='text-white font-bold text-lg'>Eloy_World</a>
                </div>
             
                {/* div for desktop navbar list */}
                <div className='hidden sm:block'>
                    <ul className='flex text-white gap-4 font-semibold items-center'>

                        
                        <li>
                            <a href="#" className='text-blue-300 hover:text-white'>Home</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-blue-300'>About</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-blue-300'>Portfolio</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-blue-300'>Testimonial</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-blue-300'>Contacts</a>
                        </li>

                         
                    </ul>

                  
                </div>

                {/* div for mobile view */}

                <div className={`absolute top-0 right-0 h-screen w-2/3 bg-blue-500 py-4 font-semibold z-20 transform transition-transform duration-300 ease-in-out 
    ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <ul className='flex flex-col text-white'>

                        <a href="#" onClick={()=>handleClose()} className='px-4 py-2 text-3xl w-full'>
                            <GiCancel />
                        </a>
                        <li className='w-full hover:bg-blue-600 py-4 '>
                            <a href="#" className='  text-blue-800 px-4 hover:text-white'>Home</a>
                        </li>
                        <li className='w-full py-3 hover:bg-blue-600 '>
                            <a href="#"  className='px-4'>About</a>
                        </li>
                        <li className='w-full py-3 hover:bg-blue-600 '>
                            <a href="#"  className='px-4'>Portfolio</a>
                        </li>
                        <li className='w-full py-3 hover:bg-blue-600 '>
                            <a href="#"  className='px-4'>Testimonial</a>
                        </li>
                        <li className='w-full py-3 hover:bg-blue-600 '>
                            <a href="#" className='px-4' >Contacts</a>
                        </li>

                         
                    </ul>

                  
                </div>


                    {/* toggle button for hamburger */}
                 <a href="#" onClick={()=>handleOpen()} className='text-white text-2xl sm:hidden'>
                            <GiHamburgerMenu />
                        </a>
            </nav>
           </header>
        </div>
    )
}

export default Navbar