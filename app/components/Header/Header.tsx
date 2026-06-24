
import { IoIosArrowDown } from "react-icons/io";

type props = {
    setShow: React.Dispatch<React.SetStateAction<boolean>>,
    show:boolean,
    showConnect:boolean,
    setShowConnect:React.Dispatch<React.SetStateAction<boolean>>,
}

function Header({setShow , show , showConnect , setShowConnect}:props) {

return (
    <div className=" bg-red-400 h-auto md:h-99 rounded-bl-[60px] ">

        <div className="container mx-auto py-8 md:py-14 flex justify-between">
            <div className="flex items-center gap-9 w-111">
                <div className="flex items-center justify-between w-full ">
                    <img src="./images/logo.svg" alt="" />
                    {!show ? (<img onClick={()=> setShow(true)} className="cursor-pointer flex md:hidden" src="./images/icon-hamburger.svg" alt="" />) : (<img onClick={()=> setShow(false)} className="cursor-pointer flex md:hidden" src="./images/icon-close.svg" alt="" />)}
                </div>
                <div className="hidden  md:flex gap-5 text-zinc-100 font-semibold text-sm">
                    <a href="" className="flex items-center gap-2">Product <IoIosArrowDown /></a>
                    <a href="" className="flex relative items-center gap-2" >Company <IoIosArrowDown /></a>
                    <a href="" className="flex items-center gap-2" onClick={(e)=> {e.preventDefault(); setShowConnect(!showConnect)}}>Connect <IoIosArrowDown className={`transition-transform duration-700 ${showConnect ? "rotate-180" : ""}`}/></a>
                    {showConnect && (
                        <div className="flex absolute top-24 left-122 flex-col bg-white text-zinc-500  w-33 p-4 gap-3 rounded-md">
                            <span className="hover:text-zinc-800 cursor-pointer">Contact</span>
                            <span className="hover:text-zinc-800 cursor-pointer">Newsletter</span>
                            <span className="hover:text-zinc-800 cursor-pointer">LinkedIn</span>
                        </div>
                    )}
                </div>
            </div>

        <div className="hidden md:flex items-center gap-4">
            <a href="" className="text-zinc-50">Login</a>
            <a href="" className="bg-white text-red-400 hover:bg-red-200  px-7 py-2 font-bold text-sm rounded-3xl">Sign Up</a>
        </div>

        </div>

        <div className="flex items-center justify-center text-center px-6 flex-col ">
            <h1 className="text-5xl font-bold text-white pt-9">A modern publishing platform</h1>
            <p className="text-gray-300 py-3">Grow your audience and build your online brand</p>
            <div className="flex gap-4 py-6">
                <button className="bg-white text-red-400 px-4 py-2 font-bold text-sm rounded-3xl">Start for Free</button>
                <button className="border border-gray-200 text-gray-200 px-4 py-2 font-bold text-sm rounded-3xl">Learn More</button>
            </div>
        </div>

    </div>
)
}

export default Header
