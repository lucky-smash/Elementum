'use client';

import Image from 'next/image';
import { FC } from 'react';

const Footer: FC = () => {
    return (
        <footer className="w-full bg-[#D7EEDD] font-gerbil ">

            {/* Subscribe Section */}
            <div className="relative text-center justify-center items-center max-w-[1400px] mx-auto py-32 px-4 isolate">
                
                <div className="relative z-10 space-y-6">
                    <h2 className="text-5xl md:text-6xl lg:text-[72px] text-black leading-[1.05] font-gerbil">
                        Subscribe to <br />
                        our newsletter
                    </h2>
                    <p className="text-[#1A1A1A] text-lg md:text-xl max-w-md mx-auto font-sans opacity-70">
                        To make your stay special and even more memorable
                    </p>
                    <div className="pt-6">
                        <button className="bg-black text-white text-lg px-10 py-5 rounded-full hover:scale-105 hover:bg-gray-900 transition-all duration-300 shadow-xl">
                            Subscribe Now
                        </button>
                    </div>
                </div>

                {/* Decorative Purple Half-Circle */}
                <div className="absolute top-1/2 -right-4 md:-right-10 -translate-y-1/2 w-32 md:w-48 h-64 md:h-96 -z-10 opacity-80" >
                    <img src="/images/ellipse-736.png" alt="" className="w-full h-full object-contain rotate-[-15deg]" />
                </div>
                
                {/* Decorative subscribeArrows */}
                <div className="absolute top-10 left-[5%] md:left-[15%] w-32 md:w-40 h-40 -z-10 opacity-40 rotate-12" >
                    <img src="/images/subscribeArrow.png" alt="" className="w-full h-full object-contain" />
                </div>

                <div className="absolute bottom-10 right-[5%] md:right-[15%] w-32 md:w-40 h-40 -z-10 opacity-40 -rotate-12" >
                    <img src="/images/subscribeArrow.png" alt="" className="w-full h-full object-contain" />
                </div>
            </div>

            {/* Main Footer Links */}
            <div className="max-w-7xl mx-auto py-24 px-8 md:px-16 border-t border-black/10 mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-left">

                    {/* Column 1: Company */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold text-gray-400">Company</h4>
                        <ul className="space-y-4 text-black text-[17px] font-sans">
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Home</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Studio</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Service</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Blog</a></li>
                        </ul>
                    </div>

                    {/* Column 2: Terms & Policies */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold text-gray-400">Terms & Policies</h4>
                        <ul className="space-y-4 text-black text-[17px] font-sans">
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Privacy Policy</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Explore</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Accessibility</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Follow Us */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold text-gray-400">Follow Us</h4>
                        <ul className="space-y-4 text-black text-[17px] font-sans">
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Instagram</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">LinkedIn</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Youtube</a></li>
                            <li><a href="#" className="hover:opacity-60 transition-opacity">Twitter</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Details & Contacts */}
                    <div className="space-y-8">
                        <h4 className="uppercase tracking-widest text-sm font-semibold text-gray-400">Contact</h4>
                        <div className="space-y-4 text-black text-[17px] font-sans">
                            <p className="leading-relaxed opacity-80">1238 Blue Harbor Ln, STE 20, Chicago, IL 60287 </p>
                            <p className="opacity-80">1-23-456789000</p>
                            <a href="mailto:info@elementum.com" className="hover:opacity-60 transition-opacity">info@elementum.com</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
