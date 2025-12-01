import { Search } from "lucide-react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
export default function Navebar() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <>
            <nav className="flex sticky shadow-lg z-30 top-0 bg-white h-13 sm:h-17 justify-between align-center p-3 sm:p-5 shadow-gray-300 z-10">
                <div>
                    <h1 className="font-bold text-blue-500 text-[20px] sm:text-left sm:w-30 text-center w-100 cursor-pointer">Doctor AI</h1>
                </div>
                <div className="absolute right-3 sm:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={25} /> : <Menu size={25} />}
                </div>
                <div>
                    <ul className="hidden style-none sm:flex justify-center cursor-pointer gap-4 md:gap-6 " >
                        <li className="hover:text-blue-500">Home</li>
                        <li className="hover:text-blue-500">About</li>
                        <li className="hover:text-blue-500">Services</li>
                        <li className="hover:text-blue-500">Pages</li>
                        <li className="hover:text-blue-500">Blogs</li>
                        <li className="hover:text-blue-500">Contact</li>
                    </ul>
                </div>
                <div className="hidden sm:flex justify-center align-center gap-4">
                    <Search className="text-black cursor-pointer m-2 w-6 h-6 hover:text-blue-500 " />
                    <button className="w-[125px] h-[35px] cursor-pointer text-white bg-blue-500 rounded-[5px] hover:bg-emerald-400">Appointment</button>
                </div>
            </nav >
            <div className={`fixed top-13 w-full h-100 bg-white z-20 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} transition-transform`}
            >
                <ul className="flex flex-col p-4 space-y-4 text-gray-700 font-medium">
                    <li className="hover:text-blue-600 cursor-pointer text-center">Home</li>
                    <li className="hover:text-blue-600 cursor-pointer text-center">About</li>
                    <li className="hover:text-blue-600 cursor-pointer text-center">About</li>
                    <li className="hover:text-blue-600 cursor-pointer text-center">Services</li>
                    <li className="hover:text-blue-600 cursor-pointer text-center">Pages</li>
                    <li className="hover:text-blue-600 cursor-pointer text-center">Blogs</li>
                    <li className="hover:text-blue-600 cursor-pointer text-center">Contact</li>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
                        Appointment
                    </button>
                </ul>
            </div>
            {isOpen && (<div className="fixed top-110 inset-0 backdrop-blur-sm z-10"></div>)}
        </>
    )
}
{
    /*
    
                
                

                {isOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
                        onClick={() => setIsOpen(false)}
                    ></div>
                )}
    
    */
}