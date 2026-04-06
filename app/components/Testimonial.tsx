'use client';

import Image from 'next/image';
import { FC } from 'react';

const Testimonial: FC = () => {
    const avatars = [
        { id: 1, src: '/images/team/member1.png', className: 'top-10 left-[15%] w-16 h-16 md:w-24 md:h-24' },
        { id: 2, src: '/images/team/member2.png', className: 'top-32 left-[5%] w-14 h-14 md:w-20 md:h-20' },
        { id: 3, src: '/images/team/member3.png', className: 'bottom-20 left-[10%] w-12 h-12 md:w-16 md:h-16' },
        { id: 4, src: '/images/team/member4.png', className: 'bottom-4 left-[20%] w-16 h-16 md:w-24 md:h-24' },
        { id: 5, src: '/images/team/member5.png', className: 'top-10 right-[20%] w-12 h-12 md:w-16 md:h-16' },
        { id: 6, src: '/images/team/member6.png', className: 'bottom-32 right-[5%] w-14 h-14 md:w-20 md:h-20' },
        { id: 7, src: '/images/team/member7.png', className: 'bottom-4 right-[15%] w-24 h-24 md:w-36 md:h-36' },
        { id: 8, src: '/images/team/member8.png', className: 'top-1/2 right-[10%] w-12 h-12 md:w-16 md:h-16' },
    ];

    return (
        <section className="bg-white py-20  font-gerbil  relative">

            {/* Headline Header */}
            <div className="max-w-6xl  text-center  mb-0 relative z-20">
                <h2 className="text-xl md:text-6xl lg:text-[32px] text-black font-gerbil  max-w-6xl  ">
                    <span className="relative inline-block px-1 py-1 mr-4 isolate">
                        What
                        <div className="absolute inset-0 bg-[#D7EEDD] rounded-[50px] -z-10 scale-x-100" />
                    </span>
                    <span>our customer</span>
                    <div />
                    <span className="relative   ml-5 isolate">
                        says About Us
                        <div className="absolute -bottom-4 md:-bottom-4 right-[-10px] w-50 h-10 -z-10 translate-y-1">
                            <Image
                                src="/images/vector-5.png"
                                alt=""
                                fill
                                className="object-contain filter "
                            />
                        </div>
                    </span>
                </h2>
            </div>

            {/* Testimonial Quote Card Container */}
            <div className="max-w-7xl mx-auto relative min-h-[500px] flex items-center justify-center pt-0">

                {/* Floating Avatars Cluster */}
                {avatars.map((avatar) => (
                    <div
                        key={avatar.id}
                        className={`absolute rounded-full  overflow-hidden z-10 transition-transform duration-700 hover:scale-110 active:scale-95 animate-pulse-slow ${avatar.className}`}
                    >
                        <Image
                            src={avatar.src}
                            alt="Customer"
                            fill
                            className="object-cover"
                        />
                    </div>
                ))}

                {/* Central Quote Card */}
                <div className="relative z-20 bg-[#D7EEDD4D]   rounded-[40px] px-12 py-8 max-w-2xl  text-center isolate mt-[-150]">

                    {/* Quotation Marks */}
                    <div className="absolute top-8 left-8  -z-10">
                        <img src="/images/comma.png" alt="" className="w-9 h-8" />
                    </div>

                    <p className="text-[#1A1A1A] text-lg md:text-xl lg:text-[20px]  font-sans  font-light max-w-md mx-auto">
                        "Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable."
                    </p>

                    <div className="absolute bottom-8 right-8  -z-10 ">
                        <img src="/images/comma copy.png" alt="" className="w-9 h-8" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;
