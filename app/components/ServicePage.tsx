'use client';

import Image from 'next/image';
import { FC } from 'react';

const ServicePage: FC = () => {
    const services = [
        {
            context: "Office of multiple\ninterest content",
            title: "Collaborative & partnership"
        },
        {
            context: "The hanger US Air force\ndigital experimental",
            title: "We talk about our weight"
        },
        {
            context: "Delta faucet content,\nsocial, digital",
            title: "Piloting digital confidence"
        }
    ];

    return (
        <section className="bg-white py-24 px-4 md:px-16 font-gerbil overflow-hidden">
            {/* Headline Header */}
            <div className="max-w-6xl mx-auto text-center mb-24">
                <h2 className="text-4xl md:text-6xl lg:text-[72px] text-black leading-[1.05] font-gerbil flex items-center justify-center flex-wrap gap-x-6">
                    <span>What we</span>
                    <span className="relative inline-block px-10 py-1 isolate">
                        can
                        <div className="absolute inset-0 bg-[#D4F0E0] rounded-[50px] -z-10" />
                    </span>
                    <span className="relative inline-block px-2 isolate">
                        offer
                        <div className="absolute -bottom-4 md:-bottom-6 left-0 w-full h-8 -z-10 translate-y-1">
                            <Image
                                src="/images/vector-5.png"
                                alt=""
                                fill
                                className="object-contain filter brightness-0 opacity-80"
                            />
                        </div>
                    </span>
                    <span>you!</span>
                </h2>
            </div>

            {/* Services Rows */}
            <div className="max-w-7xl mx-auto border-t border-black/10 mt-16">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="flex flex-col md:flex-row items-center justify-between py-12 md:py-20 border-b border-black/10 group cursor-pointer hover:bg-gray-50/50 transition-all duration-500 px-4 md:px-8"
                    >
                        {/* Left Metadata Text */}
                        <div className="w-full md:w-[250px] text-[#A0A0A0] text-[15px] leading-relaxed font-sans mb-6 md:mb-0 whitespace-pre-line text-center md:text-left opacity-80">
                            {service.context}
                        </div>

                        {/* Main Service Title */}
                        <div className="flex-1 text-center md:text-left md:pl-20">
                            <span className="text-3xl md:text-4xl lg:text-[52px] text-black font-light leading-tight transition-transform duration-500 group-hover:translate-x-4 inline-block font-gerbil">
                                {service.title}
                            </span>
                        </div>

                        {/* Diagonal Arrow Icon Link */}
                        <div className="w-full md:w-auto flex justify-center md:justify-end mt-10 md:mt-0">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-black/10 flex items-center justify-center transition-all duration-500 group-hover:bg-black group-hover:scale-110 group-hover:border-black">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    className="w-7 h-7 text-black group-hover:text-white transform transition-transform duration-500 -rotate-45"
                                >
                                    <path
                                        d="M5 12h14M12 5l7 7-7 7"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ServicePage;
