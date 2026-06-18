import React from 'react'
import { FaGithub } from "react-icons/fa";
import { RiLogoutBoxRLine } from "react-icons/ri";


const page = () => {
  return (
    <section className='my-20'>
      <div>
        <h1 className='text-4xl sm:text-4xl md:text-5xl lg:text-5xl text-center font-orbitron font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#a01fe6] bg-clip-text text-transparent px-5 sm:px-6' >Projects</h1>
    <p className='text-center lg:text-xl px-2 sm:px-3'>A collection of innovative web experiences and cutting-edge applications</p>

        <div className="mt-10 md:mt-13 lg:mt-15 grid lg:grid-cols-3 px-[10px] gap-[15px] sm:grid-cols-2 sm:max-w-[620px] md:grid-cols-2 md:max-w-[700px] lg:max-w-[1000px] lg:gap-[15px] mx-auto">


          <div className='rounded-2xl border border-[#2dd4bf] overflow-hidden'>
            <div className='aspect-[16/9] relative overflow-hidden'>
              <img src="https://media.gettyimages.com/id/2193247029/photo/business-team-analyzing-interactive-digital-dashboards-with-data-visualizations.jpg?s=170667a&w=gi&k=20&c=F8Lv76DejD8WJt_6odnQRmRfez0YlD_Vv5nb_IFcbzI=" className='w-full h-full' />
              <div className='w-[50px] aspect-square absolute top-[3%] right-[3%] flex justify-center items-center rounded-full bg-[#0af1ea]/3 backdrop-blur-2xl'>
                <FaGithub className='text-2xl text-[#0af1ea]' />
              </div>
            </div>
            <div className='p-3'>
              <h3 className='text-xl text-[#2dd4bf]'>Ecommerce</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem officiis dicta adipisci odio inventore sint deleniti doloribus sed quo.</p>

              <div className='flex gap-[8px] flex-wrap mt-3'>
              {
              ["HTML", "CSS", "Javascript", "React js"].map((item, index)=>{
                return (
                  <div className='px-5 py-1 text-sm bg-gradient-to-bl from-[#1d004fda] to-[#018cba] font-medium   rounded-4xl border border-[#03ffdd] text-[#2dd4bf]' key={index}>
                    {item}
                  </div>
                )
              })
            }
            </div>

            <button className='mt-5 px-4 py-1 flex gap-[5px] items-center text-lg text-[#9901fe] font-medium border border-[#a501fe] rounded-4xl bg-[#a501fe]/10 backdrop-blur-2xl'>
              <RiLogoutBoxRLine className='text-md' />
              <p>Live Demo</p>
            </button>
            </div>
            
          </div>



        </div>

      </div>

    </section>
  )
}

export default page
