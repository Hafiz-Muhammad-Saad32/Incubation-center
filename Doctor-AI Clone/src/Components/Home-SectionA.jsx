import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
export default function Sections() {
    const [testiIndex, setTestiIndex] = useState(0);
    const [doctorIndex, setDoctorIndex] = useState(0);

    return (
        <>
            <section className="flex flex-col lg:flex-row items-center gap-10 px-6 md:px-10 lg:px-20 py-20">
                <div className="relative lg:w-1/2 w-full mx-auto px-10 lg:px-0 mb-28 md:mb-0">
                    <img className="rounded-lg md:w-100 w-52 shadow-lg" src="https://doctor-ai-chatbot.vercel.app/doctor1.jpg" alt="" />
                    <img className="absolute w-40 md:w-64 top-36 left-28 md:top-40 md:left-56 border-4 border-white rounded-lg shadow-md" src="https://doctor-ai-chatbot.vercel.app/doctor2.jpg" alt="" />
                </div>
                <div className="flex flex-col gap-3">
                    <p className="text-blue-500 font-medium">About Us</p>
                    <h1 className="font-bold text-3xl">From Symptoms to Solutions: Your 24/7 AI Health Partner</h1>
                    <p>Welcome to <strong>Doctor AI</strong>, an AI-powered medical assistant designed to help you with quick disease diagnosis, medicine suggestions, and doctor recommendations.</p>
                    <ul class="mt-5 space-y-2">
                        <li className="flex gap-1">
                            <span class="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center mr-3">✓</span>
                            Ambulance Services
                        </li>
                        <li className='flex gap-1'><span class="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center mr-3">✓</span>Pharmacy On Clinic</li>
                        <li className='flex gap-1'><span class="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center mr-3">✓</span>24/7 Medical Emergency</li>
                        <li className='flex gap-1'><span class="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center mr-3">✓</span>Oxygen On Whee</li>
                        <li className='flex gap-1'><span class="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center mr-3">✓</span>On Duty Doctors</li>
                    </ul>

                    <button className="w-[125px] h-[35px] cursor-pointer text-white bg-blue-500 rounded-[5px] hover:bg-emerald-400">Discover More</button>
                </div>
                <hr />
                <br />
            </section>
            <section className="w-full p-5">
                <div className="flex flex-col w-full sm:flex-row-reverse shadow-lg justify-around gap-10 p-6 bg-white  rounded-2xl">
                    <div className="flex justify-center items-center  h-full"><img className="w-64 h-52 sm:w-80 md:w-96 md:h-96" src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Fhelpline_img.png&w=640&q=75" alt="" /></div>
                    <div>
                        <div className="flex flex-col gap-2">
                            <p className="text-blue-500 font-medium">🚨 Emergency Helpline. </p>
                            <h1 className="font-bold text-3xl">Need Urgent Ambulance Support?</h1>
                            <p>Call the nearest ambulance service instantly with just one tap.</p>
                            <div className="flex flex-col gap-3">
                                <div className=" p-3 bg-blue-200 rounded-2xl w-full h-20 flex flex-row items-center justify-round">Edhi Ambulance <br />Call Now</div>
                                <div className="p-3 bg-blue-200 rounded-2xl w-full h-20 flex flex-row items-center justify-round">Chhipa Ambulance <br /> Call Now </div>
                                <div className="p-3 bg-blue-200 rounded-2xl w-full h-20 flex flex-row items-center justify-round">Aman Ambulance <br /> Cal Now</div>
                            </div>
                            <button className="w-[145px] h-[35px] cursor-pointer text-white bg-blue-500 rounded-[5px] hover:bg-emerald-400">🚑 Get Help Now</button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="p-16 bg-gray-100 text-center mt-20 flex flex-col gap-4">
                    <h2 className="text-3xl font-bold text-blue-500">What Our Clients Say</h2>
                    <p className="text-gray-600 text-lg mt-2">See what our customers have to say about our services</p>

                    <div className="relative">
                        <button onClick={() => setTestiIndex(i => i === 0 ? 2 : i - 1)}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition">
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <button onClick={() => setTestiIndex(i => i === 2 ? 0 : i + 1)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition">
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        <div className="overflow-hidden rounded-2xl">
                            <div className="flex transition-transform duration-500 ease-in-out"
                                style={{ transform: `translateX(-${testiIndex * 100}%)` }}>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto">
                                        <div className="flex justify-center gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                                        </div>
                                        <p className="text-gray-700 text-lg italic mb-6">This service exceeded my expectations! The team was professional and the experience was smooth and hassle-free. Highly recommended!</p>
                                        <div className="flex items-center gap-4">
                                            <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Freview-2.png&w=128&q=75" alt="customer" className="w-14 h-14 rounded-full object-cover border-4 border-gray-200" />
                                            <div className="text-left">
                                                <h4 className="font-bold text-gray-900">John Doe</h4>
                                                <p className="text-sm text-gray-500">Patient</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto">
                                        <div className="flex justify-center gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                                        </div>
                                        <p className="text-gray-700 text-lg italic mb-6">This service exceeded my expectations! The team was professional and the experience was smooth and hassle-free. Highly recommended!</p>
                                        <div className="flex items-center gap-4">
                                            <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Freview-2.png&w=128&q=75" alt="customer" className="w-14 h-14 rounded-full object-cover border-4 border-gray-200" />
                                            <div className="text-left">
                                                <h4 className="font-bold text-gray-900">John Doe</h4>
                                                <p className="text-sm text-gray-500">Patient</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto">
                                        <div className="flex justify-center gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                                        </div>
                                        <p className="text-gray-700 text-lg italic mb-6">This service exceeded my expectations! The team was professional and the experience was smooth and hassle-free. Highly recommended!</p>
                                        <div className="flex items-center gap-4">
                                            <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Freview-2.png&w=128&q=75" alt="customer" className="w-14 h-14 rounded-full object-cover border-4 border-gray-200" />
                                            <div className="text-left">
                                                <h4 className="font-bold text-gray-900">John Doe</h4>
                                                <p className="text-sm text-gray-500">Patient</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto">
                                        <div className="flex justify-center gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                                        </div>
                                        <p className="text-gray-700 text-lg italic mb-6">This service exceeded my expectations! The team was professional and the experience was smooth and hassle-free. Highly recommended!</p>
                                        <div className="flex items-center gap-4">
                                            <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Freview-2.png&w=128&q=75" alt="customer" className="w-14 h-14 rounded-full object-cover border-4 border-gray-200" />
                                            <div className="text-left">
                                                <h4 className="font-bold text-gray-900">John Doe</h4>
                                                <p className="text-sm text-gray-500">Patient</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-blue-600 mb-3">Find a Doctor</h2>
                    <p className="text-gray-600 mb-10">Search for experienced specialists across different fields.</p>

                    <div className="mt-8 mx-auto max-w-[70%] sm:max-w-[85%] lg:max-w-4xl">
                       <div class="relative" role="region" aria-roledescription="carousel">
                        <button onClick={() => setDoctorIndex(i => i === 0 ? 3 : i - 1)}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition">
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <button onClick={() => setDoctorIndex(i => i === 3 ? 0 : i + 1)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover行き:bg-gray-50 transition">
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        <div className="overflow-hidden rounded-2xl">
                            <div className="flex transition-transform duration-500 ease-in-out"
                                style={{ transform: `translateX(-${doctorIndex * 100}%)` }}>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-sm mx-auto">
                                        <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Fteam-1.jpg&w=640&q=75" alt="doctor" className="w-full h-64 object-cover" />
                                        <div className="p-6 text-center">
                                            <h3 className="text-xl font-bold text-gray-800">Dr. Mark Wilson</h3>
                                            <p className="text-blue-600 font-medium mb-4">Ophthalmologist</p>
                                            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                                                View Profile
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-sm mx-auto">
                                        <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Fteam-1.jpg&w=640&q=75" alt="doctor" className="w-full h-64 object-cover" />
                                        <div className="p-6 text-center">
                                            <h3 className="text-xl font-bold text-gray-800">Dr. Mark Wilson</h3>
                                            <p className="text-blue-600 font-medium mb-4">Ophthalmologist</p>
                                            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                                                View Profile
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-sm mx-auto">
                                        <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Fteam-1.jpg&w=640&q=75" alt="doctor" className="w-full h-64 object-cover" />
                                        <div className="p-6 text-center">
                                            <h3 className="text-xl font-bold text-gray-800">Dr. Mark Wilson</h3>
                                            <p className="text-blue-600 font-medium mb-4">Ophthalmologist</p>
                                            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                                                View Profile
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-sm mx-auto">
                                        <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Fteam-1.jpg&w=640&q=75" alt="doctor" className="w-full h-64 object-cover" />
                                        <div className="p-6 text-center">
                                            <h3 className="text-xl font-bold text-gray-800">Dr. Mark Wilson</h3>
                                            <p className="text-blue-600 font-medium mb-4">Ophthalmologist</p>
                                            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                                                View Profile
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full shrink-0 px-4">
                                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-sm mx-auto">
                                        <img src="	https://doctor-ai-chatbot.vercel.app/_next/image?url=%2Fteam-1.jpg&w=640&q=75" alt="doctor" className="w-full h-64 object-cover" />
                                        <div className="p-6 text-center">
                                            <h3 className="text-xl font-bold text-gray-800">Dr. Mark Wilson</h3>
                                            <p className="text-blue-600 font-medium mb-4">Ophthalmologist</p>
                                            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                                                View Profile
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </div> 
                    </div>
                </div>
            </section>


            <section className="bg-blue-50 w-full  p-18">
                <div className="flex flex-col gap-8">
                    <h1 className="text-blue-500 text-center font-medium">FAQ</h1>
                    <h1 className="text-[30px] text-center  font-bold">Frequently Asked Questions</h1>
                    <div className="flex flex-col sm:flex-row justify-around align-center gap-7">
                        <div className="flex flex-col gap-5">
                            <div className="sm:max-w-130 min-h-24 font-bold text-blue-600 bg-blue-200 p-7 rounded-2xl border-2 border-b-blue-600 ">What Happens To My Sample Once I Have Provided It?</div>
                            <div className="max-w-130 min-h-24 font-bold text-blue-600 bg-blue-200 p-7 rounded-2xl border-2 border-b-blue-600 ">Where Can I Go To Provide A Sample For Testing?</div>
                            <div className="max-w-130 min-h-24 font-bold text-blue-600 bg-blue-200 p-7 rounded-2xl border-2 border-b-blue-600 ">Where Can I Go To Provide A Sample For Testing?What Will Laboratory Testing Cost Me?</div>
                            <div className="max-w-130 min-h-24 font-bold text-blue-600 bg-blue-200 p-7 rounded-2xl border-2 border-b-blue-600 ">Can I Make Appointments by Phone?</div>
                            <div className="max-w-130 min-h-24 font-bold text-blue-600 bg-blue-200 p-7 rounded-2xl border-2 border-b-blue-600 ">Using Innovative Technology</div>
                        </div>
                        <div className=" sm:h-130 sm:m-5  rounded-2xl border-2  max-w-90 border-b-blue-500"><img className="sm:w-87 " src="https://doctor-ai-chatbot.vercel.app/doctor_2.png" alt="" /></div>
                    </div>

                </div>
            </section>
        </>
    )
}
