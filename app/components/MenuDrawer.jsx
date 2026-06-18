import React from 'react'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { CiMenuFries } from "react-icons/ci";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IoClose } from "react-icons/io5";
import { IoCloseOutline } from "react-icons/io5";

const MenuDrawer = ({ open, setOpen }) => {
    const pathname = usePathname();
    return (
        <div>
            <Sheet>
                <SheetTrigger>
                    <CiMenuFries className="text-4xl text-[#2dd4bf] font-bold" />
                </SheetTrigger>
                <SheetContent className="[&>button:first-of-type]:hidden border border-[#00ffff] shadow-[0px_0px_30px_#00ffff]  z-1000 w-[300px] overflow-auto ">

                    
                    <div className='min-h-[250px] relative bg-black/20 backdrop-blur-2xl text-[#ccf] w-full h-full flex items-center overflow-auto'>
                        <div className='flex flex-col gap-[25px] mx-auto w-full'>
                            <SheetClose className="absolute top-[30px] right-[30px] text-3xl">
                        <IoCloseOutline className="text-[#00ffff]"/>
                    </SheetClose>
                                <Link href="/" className={`${pathname=="/"? "font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#9002dd] bg-clip-text text-transparent": ""} text-center font-orbitron text-lg sm:text-xl font-bold  text-center`}>HOME</Link>
                             <Link href="/education" className={`${pathname=="/education"? "font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#9002dd] bg-clip-text text-transparent": ""} text-center font-orbitron text-lg sm:text-xl font-bold  text-center`}>EDUCATION</Link>
                            <Link href="/projects" className={`${pathname=="/projects"? "font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#9002dd] bg-clip-text text-transparent": ""} text-center font-orbitron text-lg sm:text-xl font-bold  text-center`}>PROJECTS</Link>
                            <Link href="/contact" className={`${pathname=="/contact"? "font-bold bg-gradient-to-r from-[#00ffff] via-[#0183af] to-[#9002dd] bg-clip-text text-transparent": ""} text-center font-orbitron text-lg sm:text-xl font-bold  text-center`}>CONTACT</Link>
                        </div>
                    </div>

                </SheetContent>
            </Sheet>
        </div>
    )
}

export default MenuDrawer
