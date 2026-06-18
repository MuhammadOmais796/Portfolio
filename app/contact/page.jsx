import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { FaLocationArrow } from "react-icons/fa6";

const page = () => {
  return (
    <section  id='contact'  className='my-20'>
<div>
                    <h1 className='text-4xl sm:text-4xl md:text-5xl lg:text-5xl text-center font-orbitron font-bold bg-gradient-to-r from-[#3affff] via-[#3cb9e3] to-[#1c0228] bg-clip-text text-transparent px-5 sm:px-6' >Get In Touch</h1>
    <p className='text-center lg:text-xl px-2 sm:px-3'>Let's collaborate on creating the next groundbreaking digital experience</p>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 sm:max-w-[500px] md:max-w-[500px] lg:max-w-[800px] gap-[30px]  mx-[10px] sm:mx-auto px-1 sm:px-5 lg:p-0">
        <div className='flex flex-col gap-[20px]'>
            <div className='border bg-[#0af1ea]/4 backdrop-blur-2xl p-5 py-7 rounded-2xl border-[#0af1ea] flex flex-col gap-[5px]'>
                <MdEmail className='text-5xl text-[#0af1ea]' />
                <div className='text-2xl text-[#0af1ea]'>Email</div>
                <div className='text-lg text-wrap'>muhammadomais654@gmail.com</div>
            </div>
            <div className='border bg-[#0af1ea]/4 backdrop-blur-2xl p-5 py-7 rounded-2xl border-[#0af1ea] flex flex-col gap-[5px]'>
              
              <FaPhoneAlt className='text-4xl text-[#0af1ea]' />
                <div className='text-2xl text-[#0af1ea]'>Phone</div>
                <div className='text-lg'>+923212639731</div>
            </div>
            <div className='border bg-[#0af1ea]/4 backdrop-blur-2xl p-5 py-7 rounded-2xl border-[#0af1ea] flex flex-col gap-[5px]'>
              
              <IoLocationSharp  className='text-4xl text-[#0af1ea]' />
                <div className='text-2xl text-[#0af1ea]'>Location</div>
                <div className='text-lg'>Flat # A305 Raza Residency Malir Karachi, Pakistan</div>
            </div>

        </div>
        <div className='border border-[#0af1ea] bg-[#0af1ea]/4 backdrop-blur-2xl p-5 rounded-2xl'>
            <h1 className='mb-4 text-2xl text-[#0af1ea] font-orbitron'>Send me a message.</h1>
            <form className='flex flex-col gap-4'>
              <div className='flex flex-col gap-3'>
                <label htmlFor="name">Name</label>  
              <input className='border border-[#0af1ea]/50 focus:border-[#0af1ea] focus:outline-none focus:ring-3 focus:ring-[#0af1ea]/30 p-2 rounded-md bg-transparent text-white placeholder:text-gray-400 transition-all duration-300' id="name" type="text" name="name" placeholder='Enter your name.' />
              </div>
              <div className='flex flex-col gap-3'>
                <label htmlFor="email">Email</label>  
              <input className='border border-[#0af1ea]/50 focus:border-[#0af1ea] focus:outline-none focus:ring-3 focus:ring-[#0af1ea]/30 p-2 rounded-md bg-transparent text-white placeholder:text-gray-400 transition-all duration-300' id="email" type="email" name="email" placeholder='Enter your email.' />
              </div>
              <div className='flex flex-col gap-3'>
                <label htmlFor="subject">Subject</label>  
              <input className='border border-[#0af1ea]/50 focus:border-[#0af1ea] focus:outline-none focus:ring-3 focus:ring-[#0af1ea]/30 p-2 rounded-md bg-transparent text-white placeholder:text-gray-400 transition-all duration-300' id="subject" name="subject" placeholder='Enter your subject.' />
              </div>
              <div className='flex flex-col gap-3'>
                <label htmlFor="message">Message</label> 
                <textarea className='border border-[#0af1ea]/50 focus:border-[#0af1ea] focus:outline-none focus:ring-3 focus:ring-[#0af1ea]/30 p-2 rounded-md bg-transparent text-white placeholder:text-gray-400 transition-all duration-300' rows={4}  id="message" name="message" placeholder='Enter your message.' /> 
              </div>

              <div>
                <button className='flex items-center px-4 py-2 rounded-md border border-[#0af1ea]  flex gap-[10px] bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#a501fe] '>
                <p className='text-white font-medium text-xl'>Send a message</p>
                <FaLocationArrow className='text-white text-2xl' />
              </button>
              </div>
            </form>
        </div>
      </div>
    </div>

    </section>
      )
}

export default page
