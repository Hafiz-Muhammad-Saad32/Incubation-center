import { MapPin, Mail, Phone } from "lucide-react";
export default function Footer(){
    return(
        <footer className="flex flex-col justify-center bg-[#4C8FF5] w-full p-10 gap-10 text-white">
            <div className="w-full flex justify-center">
                <div className="flex justify-center align-center  bg-blue-300 sm:w-[470px] gap-1 sm:gap-3 bg-gr p-1.5 sm:p-4 rounded-3xl ">
                <input className="bg-white text-black rounded-3xl sm:w-80 p-1.5" type="text" placeholder="  Your Email Address" />
                <button className="bg-white text-blue-500 rounded-3xl w-26 p-0.5 sm:p-1.5 text-[12px] sm:text-[14px] font-bold cursor-pointer">Subscribe</button>
            </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center align-center sm:justify-around sm:flex-wrap gap-10  ">
                <div className="">
                    <h1 className="font-bold text-[20px] cursor-pointer">Dr AI</h1>
                    <p>"AI is driven by data, not belief."</p>
                    <a href="">support@drai.com</a>
                </div>
                <div>
                    <ul className="">
                        <li className="font-bold text-[20px] cursor-pointer">Company</li>
                        <li>Home</li>
                        <li>About</li>
                        <li>Services</li>
                    </ul>
                </div>
                <div>
                    <ul className="">
                        <li className="font-bold text-[20px] cursor-pointer">Important</li>
                        <li>How It Works</li>
                        <li>Privacy</li>
                        <li>Terms</li>
                    </ul>
                </div>
                <div>
                    <ul className="flex flex-col">
                        <li className="font-bold text-[20px] cursor-pointer">Quick Links</li>
                        <li>Why us</li>
                        <li>Pricing</li>
                        <li>Aarticles</li>
                    </ul>
                </div>
                <div>
                    <ul className="">
                        <li className="font-bold text-[20px] cursor-pointer">Info</li>
                        <li className="flex gap-2"><MapPin className="w-3.5"/><p>Tech City, CA</p></li>
                        <li className="flex gap-2 "><Phone className="w-3.5"/><p>company@drai.com</p></li>
                        <li className="flex gap-2"><Mail className="w-3.5"/><p>+1 555-123-4567</p></li>
                    </ul>
                </div>
            </div>
            <div>
                <p className="text-center">© 2025 Dr AI. All rights reserved.</p>
            </div>
        </footer>
    )
}
