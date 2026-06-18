"use client"

import React from 'react'

const Contact = () => {
  return (
    <section  className='mt-[70px]'>
<div>
      <h1>Contact</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 sm:max-w-[500px] md:max-w-[710px] md:max-w-[850px] gap-[20px]  border mx-[10px] sm:mx-auto">
        <div className='flex flex-col gap-[20px] p-3'>
            <div className='border p-5 py-7 rounded-2xl'>
                <div>Email</div>
                <div>muhammadomais654@gmail.com</div>
            </div>
            <div className='border p-5 py-7 rounded-2xl'>
                <div>Phone</div>
                <div>+923212639731</div>
            </div>
            <div className='border p-5 py-7 rounded-2xl'>
                <div>Location</div>
                <div>Flat # A305 Raza Residency Malir Karachi, Pakistan</div>
            </div>

        </div>
        <div>
            <h1 className='mb-4'>Send me a message.</h1>
            <form className='flex flex-col gap-4'>
              <div className='flex flex-col gap-3'>
                <label htmlFor="name">Name</label>  
              <input id="name" type="text" name="name" placeholder='Enter your name.' />
              </div>
              <div className='flex flex-col gap-3'>
                <label htmlFor="email">Email</label>  
              <input id="email" type="email" name="email" placeholder='Enter your email.' />
              </div>
              <div className='flex flex-col gap-3'>
                <label htmlFor="subject">Subject</label>  
              <input id="subject" name="subject" placeholder='Enter your subject.' />
              </div>
              <div className='flex flex-col gap-3'>
                <label htmlFor="message">Message</label> 
                <textarea rows={4}  id="message" name="message" placeholder='Enter your message.' /> 
              </div>

              <button>Send a message</button>
            </form>
        </div>
      </div>
    </div>

    </section>
      )
}

export default Contact
