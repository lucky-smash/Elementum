'use client';

import Image from 'next/image';
import { FC } from 'react';

const ServicePage: FC = () => {
    const services = [
        {
            context: "Office of multiple interest content",
            title: "Collaborative & partnership"
        },
        {
            context: "The hanger US Air force digital experimental",
            title: "We talk about our weight"
        },
        {
            context: "Delta faucet content, social, digital",
            title: "Piloting digital confidence"
        }
    ];

    return (
        <section className="relative bg-white pt-56 pb-32 px-4 md:px-16 font-gerbil overflow-hidden isolate">
            {/* Background Decorative Arrow */}
            <div className="absolute top-[-150px] right-[-100px] w-[700px] -z-10 pointer-events-none">
                <img src="/images/featurepageArrow.png" alt="" className="w-full h-auto" />
            </div>

            {/* Headline Header */}
            <div className="max-w-6xl mr-auto text-left mb-20">
                <h2 className="text-5xl md:text-7xl lg:text-[65px] text-black leading-[1.1] font-gerbil pt-0">
                    <span>What we </span>
                    <span className="relative inline-block px-8 py-1 isolate">
                        can
                        <div className="absolute inset-0 bg-[#D4F0E0] rounded-[50px] -z-10" />
                    </span>
                    <br />
                    <span className="relative inline-block px-2 isolate">
                        offer
                        <div className="absolute -bottom-4 md:-bottom-3 left-[-50] w-70 h-8 -z-10">
                            <Image
                                src="/images/vector-5.png"
                                alt=""
                                fill
                                className="object-contain"
                            />
                        </div>
                    </span>
                    <span> you!</span>
                </h2>
            </div>

            {/* Services Rows */}
            <div className="max-w-7xl mx-auto border-t border-black/20 ">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="flex flex-col md:flex-row items-center py-10 border-b border-black/20 group cursor-pointer hover:bg-gray-50/50 transition-all duration-300 relative"
                    >
                        {/* Left Metadata Text */}
                        <div className="w-full md:w-1/4 text-black/80 text-sm md:text-[16px] font-sans  text-center md:text-left leading-relaxed max-w-[500px]">
                            {service.context}
                        </div>

                        {/* Main Service Title */}
                        <div className="flex-1 text-center md:text-left md:pl-20 relative">
                            <h3 className="text-3xl md:text-5xl lg:text-[32px] text-black font-gerbil ">
                                {service.title}
                            </h3>

                            {/* Decorative Stamp for the third row */}
                            {index === 2 && (
                                <div className="absolute right-[10%] top-[-20px] w-24 h-24 pointer-events-none opacity-90 scale-125 z-10">

                                </div>
                            )}
                        </div>

                        {/* Arrow Link - Arrow 4.png */}
                        <div className="w-full md:w-auto flex justify-center md:justify-end mt-8 md:mt-0">
                            <div className="w-16 md:w-20">
                                <img
                                    src="/images/Arrow 4.png"
                                    alt="Read more"
                                    className="w-full h-auto transition-transform duration-300 group-hover:translate-x-3"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ServicePage;
