"use client";
import React from 'react'
import Link from 'next/link'
import MenuDrawer from './MenuDrawer'; 
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname(); 
  console.log(pathname);
  return (
    <div>
      <div className='sticky top-0 w-full z-[1000] font-orbitron'>
      <div className='flex flex-row justify-between items-center h-[80px] px-[20px] border-b border-[#2dd4bf]'>
      <div className='    text-3xl font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#9002dd] bg-clip-text text-transparent'>M.OMAIS</div>
      <div className='md:flex flex-row items-center gap-[15px] hidden'>
        <Link href="/" className={pathname == "/" ? 'shadow-[0px_0px_10px_#2dd4bf] border border-[#317ef9] px-5 py-2 rounded-xl font-black bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent': "bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent font-bold"}>HOME</Link>
        {/* <Link href="about" className={pathname == "/about" ? 'border border-[#317ef9] px-5 py-2 rounded-xl font-black bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent': ""}>ABOUT</Link> */}
        <Link href="education" className={pathname == "/education" ? 'shadow-[0px_0px_10px_#2dd4bf] border border-[1px] border-[#317ef9] px-5 py-2 rounded-xl font-black bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent': "bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent font-bold"}>EDUCATION</Link>
        <Link href="/skills" className={pathname == "/skills" ? 'shadow-[0px_0px_10px_#2dd4bf] border border-[1px] border-[#317ef9] px-5 py-2 rounded-xl font-black bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent': "bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent font-bold"}>SKILLS</Link>
        <Link href="/projects" className={pathname == "/projects" ? 'shadow-[0px_0px_10px_#2dd4bf] border border-[1px]  border-[#317ef9] px-5 py-2 rounded-xl font-black bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent': "bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent font-bold"}>PROJECTS</Link>
        <Link href="/contact" className={pathname == "/contact" ? 'shadow-[0px_0px_10px_#2dd4bf] border border-[1px] border-[#317ef9] px-5 py-2 rounded-xl font-black bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent': "bg-gradient-to-r from-[#2dd4bf] to-[#317ef9] bg-clip-text text-transparent font-bold"}>CONTACT</Link>
      </div>
      <div  className="md:hidden">
        <MenuDrawer/>
      </div>
    </div>
    </div>
    </div>
  )
}

export default Header
