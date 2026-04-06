'use client';

import Image from 'next/image';
import { FC } from 'react';

const Footer: FC = () => {
    return (
        <footer className="w-full bg-[#D7EEDD] font-gerbil ">

            {/* Subscribe Section */}
            <div className="relative text-center  max-w-full  isolate">

                <div className="relative z-10 space-y-6">
                    <h2 className="text-5xl md:text-6xl lg:text-[62px] text-black  font-gerbil py-22 pb-0">
                        Subscribe to <br />
                        our newsletter
                    </h2>
                    <p className="text-[#1A1A1A] text-sm md:text-l max-w-md mx-auto font-sans pt-[-4px] ">
                        To make your stay special and even more memorable
                    </p>
                    <div className="pt-1">
                        <button className="bg-black text-white text-sm px-5 py-3 rounded-full hover:scale-100 hover:bg-gray-900 transition-all duration-300 font-sans ">
                            Subscribe Now
                        </button>
                    </div>
                </div>

                {/* Decorative Purple Half-Circle */}
                <div className="absolute top-[100%] right-0 -translate-y-1/2 w-32 md:w-48 h-64 md:h-96 -z-10 " >
                    <img src="/images/ellipse-736.png" alt="" className='rotate-[180deg]' />
                </div>

                {/* Decorative subscribeArrows */}
                <div className="absolute top-0 left-[5%] md:left-[33%]  md:w-40 h-18 -z-10  " >
                    <img src="/images/subscribeArrow.png" alt="" className="w-full h-full object-contain" />
                </div>

                <div className="absolute top-0 right-[5%] md:right-[49%]  md:w-40 h-18 -z-10  " >
                    <img src="/images/subscribeArrow.png" alt="" className="w-full h-full object-contain" />
                </div>
            </div>

            {/* Main Footer Links */}
            <div className="max-w-5xl mx-auto py-10 px-0 border-t border-black mt-20 ">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-50 text-center md:text-left">

                    {/* Column 1: Company */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold ">Company</h4>
                        <ul className="space-y-4 text-black text-[12px] font-sans">
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Home</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Studio</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Service</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Blog</a></li>
                        </ul>
                    </div>

                    {/* Column 2: Terms & Policies */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold ">Terms & Policies</h4>
                        <ul className="space-y-4 text-black text-[12px] font-sans">
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Privacy Policy</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Explore</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Accessibility</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Follow Us */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold ">Follow Us</h4>
                        <ul className="space-y-4 text-black text-[12px] font-sans">
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Instagram</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">LinkedIn</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Youtube</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Twitter</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Details & Contacts */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold ">Contact</h4>
                        <div className="space-y-4 text-black text-[12px] font-sans">
                            <p className="leading-relaxed opacity-80">1238 Blue Harbor Ln, STE 20, Chicago, IL 60287 </p>
                            <p className="opacity-80">1-23-456789000</p>
                            <a href="mailto:info@elementum.com" className="hover:opacity-60 transition-opacity">info@elementum.com</a>
                        </div>
                    </div>
                </div>


            </div>
            <div className='text-center  text-black text-[12px] font-sans pb-10 pt-10'>
                <p>Copyright © 2024 Elementum. All rights reserved.</p>
            </div>
        </footer >
    );
};

export default Footer;
