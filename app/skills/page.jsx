import React from 'react'
import { FaHtml5 } from "react-icons/fa";


const page = () => {
  return (
    <div>
<div className='my-20 lg:max-w-[1200px] mx-auto'>
              <h1  className='text-4xl sm:text-4xl md:text-5xl lg:text-5xl text-center font-orbitron font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#a01fe6] bg-clip-text text-transparent px-5 sm:px-6'>Technical Skills</h1>
    <p  className='text-center lg:text-xl px-2 sm:px-3'>A comprehensive overview of my technical expertise and proficiency levels</p>

    <div className="mt-10 sm:mt-12 lg:mt-15 px-2 sm:px-5  lg:max-w-[950px] xl:max-w-[1100px] lg:mx-auto">
                      <div>
                <div className='mb-6 text-[#2dd4bf] text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-orbitron pl-5 border-l-[5px] border-[#2dd4bf] mb-5'>Frontend Development</div>
            </div>

    <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-[10px] sm:gap-[13px]'>
        <div className='shadow-[0px_0px_10px_#00ffff] border border-[#2dd4bf] bg-[#0183af]/4 backdrop-blur-2xl p-8 rounded-2xl'>

            <div className='flex gap-[5px] items-center'>
                <div className='aspect-square bg-[#0af1ea]/10 backdrop-blur-2xl flex justify-center items-center rounded-full w-[50px]'>
                <FaHtml5 className='text-3xl text-[#0af1ea]' />
            </div>
            <p className='font-orbitron font-bold text-xl text-white'>HTML 5</p>
            </div>
            <div className='w-full h-[8px] rounded-3xl bg-white/10 backdrop-blur mt-4'>
                <div className='h-full w-[100%] rounded-2xl bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#a501fe]'></div>
            </div>
        </div>
        
        
        <div className='shadow-[0px_0px_5px_#00ffff] border border-[#2dd4bf] bg-[#0183af]/4 backdrop-blur-2xl p-8 rounded-2xl'>

            <div className='flex gap-[10px] items-center'>
                <div className='aspect-square bg-[#0af1ea]/10 backdrop-blur-2xl flex justify-center items-center rounded-full w-[50px]'>
                <FaHtml5 className='text-3xl text-[#0af1ea]' />
            </div>
            <p className='font-orbitron font-bold text-xl text-white'>HTML 5</p>
            </div>
            <div className='w-full h-[8px] rounded-3xl bg-white/10 backdrop-blur mt-4'>
                <div className='h-full w-[100%] rounded-2xl bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#a501fe]'></div>
            </div>
        </div>

        
    </div>


    </div>



      </div>

    </div>
      )
}

export default page
