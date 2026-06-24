import { IoIosArrowDown } from "react-icons/io";

type props = {
    showConnect:boolean,
    setShowConnect:React.Dispatch<React.SetStateAction<boolean>>,
}

function NavMop({showConnect , setShowConnect}:props) {
return (
    <div className="fixed md:hidden p-6 top-19 rounded-sm left-0 right-0 bottom-0 container mx-auto bg-white shadow-lg">
        <div className="flex flex-col justify-between items-center h-88">
            <div className="flex flex-col justify-center items-center gap-6 ">
                <a href="" className="flex text-gray-700 font-semibold items-center gap-2">Product <IoIosArrowDown className="text-red-400"/></a>
                <a href="" className="flex text-gray-700 font-semibold relative items-center gap-2" >Company <IoIosArrowDown className="text-red-400"/></a>
                <a href="" className="flex text-gray-700 font-semibold items-center gap-2" onClick={(e)=> {e.preventDefault(); setShowConnect(!showConnect)}}>Connect <IoIosArrowDown className={`text-red-400 transition-transform duration-700 ${showConnect  ? "rotate-180" : ""}`}/></a>
                {showConnect && (
                    <div className="flex absolute top-40 flex-col bg-zinc-100 container  text-center text-gray-600 font-semibold  w-33 p-4 gap-3 rounded-md">
                        <span className="hover:text-zinc-800 cursor-pointer">Contact</span>
                        <span className="hover:text-zinc-800 cursor-pointer">Newsletter</span>
                        <span className="hover:text-zinc-800 cursor-pointer">LinkedIn</span>
                    </div>
                )}
            </div>
            <div className="flex flex-col justify-center gap-4 items-center border-t w-full pt-8 border-gray-100">
                <a href="">Login</a>
                <a href="" className="bg-linear-to-r from-red-400 to-red-500 py-2 px-8 rounded-3xl font-semibold text-white cursor-pointer">Sign Up</a>
            </div>
        </div>
    </div>
)
}

export default NavMop
