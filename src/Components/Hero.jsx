import React from 'react'

const Hero = () => {
  return (
    <div>
        <main className=' bg-blue-200  sm:items-center gap-8 py-8 px-8 sm:flex'>
           
            <div className='max-w-2xl mx-auto'>
                <h1 className='sm:text-3xl text-sm text-center sm:text-start'>
                   <span className='text-sm md:text-2xl'> Hi,</span> <br></br>
                    My name is<span className='sm:text-3xl uppercase font-bold text-blue-900'> Olalekan,</span> <br></br>
                    <span className='font-bold text-2xl'><span className='text-blue-600 my-6 text-4xl md:animate-bounce'>I am a Frontend Developer</span></span>
                </h1>

                <p className='py-4 text-center sm:text-start tracking-wide'>I am a web developer and a graphics designer with extensive experience of 6 years. My expertise is to create websites design, top notch graphic contents and many more.....</p>

               <div className='text-center hover:shadow-lg md:text-start w-full sm:w-70 '>
                    <button className='bg-blue-900 w-full py-2 rounded-full cursor-pointer text-white font-semibold capitalize transform hover:scale-104 transition-transform ease-in-out duration-300 hover:bg-blue-500 '>Contact me</button>
               </div>
            </div>
                {/* image section */}
           <div className='bg-gray-700 rounded-full  w-80 mx-auto my-6  '>
                 <div className=' w-full sm:w-80 flex mx-auto sm:my-0 my-6'>
                <img src="a.jpg" className='rounded-full w-full h-full max-h-[70vh] object-contain' alt="" />
            </div>
           </div>
        </main>
    </div>
  )
}

export default Hero