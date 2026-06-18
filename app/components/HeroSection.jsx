"use client";

import React from 'react'
import { FaRocket } from "react-icons/fa6";
import { IoSettings } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
// import BackgroundDots from './BackgroundDots';


const HeroSection = () => {
  return (
    <div className='relative flex flex-col justify-center items-center overflow-hidden h-[500px] sm:h-[550px] md:h-[600px] lg:h-[650px] xl:h-[650px]'> 
          <div className='bg-[#060911b0] rounded-2xl relative border border-[#2dd4bf] px-2 py-[10%] sm:px-8 sm:py-5 md:px-10 md:py-7 lg:px-10 xl:px-20  lg:py-10 xl:py-10 flex justify-center items-center flex-col w-[90%] sm:w-[auto]  shadow-[0px_0px_35px_#2dd4bf]'>
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center font-orbitron font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#5e0090] bg-clip-text text-transparent'>Muhammad <br/> Omais</h1>
        <h3 className='sm:text-sm md:text-md lg:text-lg  text-center'>Software Engineer Student | Full Stack Developer</h3>

        <div className='flex gap-[15px] sm:gap-[20px] lg:gap-[30px] mt-4'>
          <div className='aspect-square bg-[#00ffff]/10 backdrop-blur-2xl w-[45px] sm:w-[50px] md:w-[55px] lg:w-[60px] rounded-full flex justify-center items-center border border-[#00ffff]'>
            <FaRocket className='text-xl md:text-2xl lg:text-3xl text-[#00ffff]' />
          </div>  
          <div className='aspect-square bg-[#f134ff]/10 backdrop-blur-2xl w-[45px] sm:w-[50px] md:w-[55px] lg:w-[60px] rounded-full flex justify-center items-center border border-[#f134ff]'>
            <IoSettings  className='text-xl md:text-2xl lg:text-3xl text-[#f134ff]' />
          </div>  
          <div className='aspect-square bg-[#3aff44]/10 backdrop-blur-2xl w-[45px] sm:w-[50px] md:w-[55px] lg:w-[60px] rounded-full flex justify-center items-center border border-[#3aff44]'>
            <FaGraduationCap className='text-xl md:text-2xl lg:text-3xl text-[#3aff44]' />
          </div>  
          <div className='aspect-square bg-[#1fceff]/10 backdrop-blur-2xl w-[45px] sm:w-[50px] md:w-[55px] lg:w-[60px] rounded-full flex justify-center items-center border border-[#1fceff]'>
            <MdEmail  className='text-xl md:text-2xl lg:text-3xl text-[#1fceff]' />
          </div>  
        </div>


        <div className='box bg-[#06091187] rounded-xl absolute top-0 left-0 border-[#2dd4bf] border md:w-[300px] md:h-[150px] lg:w-[300px] lg:h-[150px] xl:w-[350px] xl:h-[200px] transform translate-x-[-5%] translate-y-[-60%] sm:translate-x-[-37%] sm:translate-y-[-60%] md:translate-x-[-45%] md:translate-y-[-50%] lg:translate-x-[-60%] lg:translate-y-[-30%] xl:translate-x-[-60%] xl:translate-y-[-30%] -z-1 text-[10px] sm:text-sm md:text-md shadow-[0px_0px_25px_#2dd4bf]'>
          <div className='p-2'>
            <pre><span className='text-[#ad84ffda]'>function()</span><span>{"{"}</span></pre>
            <pre className='text-[#12fb01]'>   // Innovative web experiences</pre>
            <pre>   <span className='text-[#ad84ffda]'>return</span> <span className='text-[#2dd4bf]'>cuttingEdgeDesign</span></pre>
            <div  className='text-[#ad84ffda]'>{"}"};</div>
          </div>
        </div>
        <div className='box bg-[#06091187] rounded-xl absolute top-0 right-0 border-[#2dd4bf] border lg:w-[300px] lg:h-[150px] xl:w-[300px] xl:h-[160px] transform translate-x-[-17%] translate-y-[-40%] sm:translate-x-[35%] sm:translate-y-[-20%] md:translate-x-[65%] md:translate-y-[-40%] lg:translate-x-[60%] lg:translate-y-[-10%] xl:translate-x-[60%] xl:translate-y-[-10%] -z-1 p-3 text-[10px] sm:text-sm md:text-md  shadow-[0px_0px_25px_#2dd4bf]'>
          <pre className='text-[#12fb01]'># Futuristic Development</pre>
          <pre className='text-[#2dd4bf]'>tech_stack = {"["}</pre>
          <pre className='text-[#2dd4bf]'>  "React", "Vue", "Three.js",</pre>
          <pre className='text-[#2dd4bf]'>  "Node.js", "WebGL", "AI/ML"</pre>
          <pre>{"]"};</pre>




        </div>
        <div className='box bg-[#06091187] rounded-xl absolute bottom-0 left-0 border-[#2dd4bf] border lg:w-[350px] lg:h-[200px] xl:w-[350px] xl:h-[200px] transform translate-x-[5%] translate-y-[50%] sm:translate-x-[-20%] sm:translate-y-[50%] md:translate-x-[-30%] md:translate-y-[40%] lg:translate-x-[-30%] lg:translate-y-[30%] xl:translate-x-[-30%] xl:translate-y-[35%] -z-1 p-3 text-[10px]  sm:text-sm md:text-md shadow-[0px_0px_25px_#2dd4bf]'>
          <pre className='text-[#12fb01]'>/* Interactive Elements */</pre>
          <pre className='text-[#2dd4bf]'>.hero-section {"}"}</pre>
          <pre className='text-[#2dd4bf]'>   font-size: 80px;</pre>
          <pre className='text-[#2dd4bf]'>   color: red;</pre>
          <pre className='text-[#2dd4bf]'>   animation: innovate 2s infinite;</pre>
          <pre className='text-[#2dd4bf]'>   background: futuristic-gradient;</pre>
          <pre className='text-[#2dd4bf]'>{"}"};</pre>
        </div>
          </div>

    {/* <BackgroundDots/>          */}
    </div>
  )
}

export default HeroSection
