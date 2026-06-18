import React from 'react'

const Footer = () => {
  return (
    <div className='h-[70px] px-3 text-[#2dd4bf] text-center flex justify-center items-center border-t border-[#2dd4bf]'>
      © {new Date().getFullYear().toString()} M.Omais. All rights reserved.
    </div>
  )
}

export default Footer
