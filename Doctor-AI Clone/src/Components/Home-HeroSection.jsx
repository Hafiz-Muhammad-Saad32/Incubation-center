
export default function HeroSection() {
    return (
        <>
            <div className="bg-[#D5FBF4] flex h-full flex-col-reverse md:py-43 md:flex-row justify-around items-center ">
                <div className=" px-20 py-22"> 
                    <p className="text-blue-500 font-medium">Welcome to Doctor AI</p>
                    <h1 className="text-[50px] font-bold">We Are Committed</h1>
                    <h1 className="text-[50px] font-bold">To Your Health</h1>
                    <p className="text-3 font-bold text-gray-600">Stay safe, stay healthy – your AI-powered healthcare partner is just a click away!</p>
                    <button className="text-white bg-blue-500 rounded px-5 py-3 m-5 cursor-pointer hover:bg-green-400">Chat With Doctor AI</button>
                    <div className="flex gap-4 font-medium">
                        <div>
                            <p className="text-[25px]">355k+</p>
                            <p>Recovered Patients</p>
                        </div>
                        <div>
                            <p className="text-[25px]">98%</p>
                            <p>Good Review</p>
                        </div>
                        <div>
                            <p className="text-[25px]">120+</p>
                            <p>Popular Doctors</p>
                        </div>
                    </div>
                </div>
                <div className="m-12 relative">
                    <div className="bg-[#BBE4EC] w-90 h-90 sm-w-130 sm-130 rounded-full flex justify-center items-center">
                        <div className="bg-[#4CF17E] w-70 h-70 sm-w-105 sm-h-105 rounded-full flex justify-center items-center">
                            
                        </div>
                    </div>
                    <div className="w-full flex justify-center">
                        <img className="absolute sm:w-[400px] w-70 top-20 z-10" src="https://doctor-ai-chatbot.vercel.app/doctor_2.png" alt="" />
                    </div> 
                </div>
            </div>
        </>
    )
}