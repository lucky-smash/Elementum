'use client';

import Image from 'next/image';
import { FC } from 'react';

const FeaturePage: FC = () => {
  return (
    <section className="relative py-28 px-4 md:px-16 bg-white font-gerbil overflow-hidden pb-0">

      {/* --- Section 1: Tomorrow should be better than today --- */}
      <div className="relative z-10 flex flex-col md:flex-row items-center min-h-[500px] ">
        {/* {FeaturepageArrow} - Restored and Positioned */}
        <div className="absolute right-[-65px] bottom-[-290px] w-[1000px]  z-0 top-[300px] " >
          <img src="/images/featurepageArrow1.png" alt="" />
        </div>
        <div className=" z-20 ">
          <h2 className="text-xl md:text-xl lg:text-[40px] text-black leading-[1.1] font-gerbil mt-[-150px]">
            Tomorrow should <br />
            <div className='relative top-[-15px] -z-10 '><img src="/images/vector-5.png" alt="vector" width={250} /></div>
            <span className="relative py-1 z-0">
              be better than today
              <div className="absolute top-[-5] right-3 w-30 h-13 bg-[#D4F0E0] rounded-[50px] -z-10 scale-x-130" />
            </span>

          </h2>
          <p className="text-[#1A1A1A] opacity-70 max-w-xl text-sm mx-auto md:mx-0 font-sans mt-5">
            We are a team of strategists, designers, communicators, and researchers.
            Together, we believe that progress only happens when you refuse to play things safe.
          </p>
          <div className="pt-4 flex items-center justify-center md:justify-start group cursor-pointer">
            <span className="text-black  pb-1 text-sm font-sans">Read more</span>
            <div className="ml-2">
              <img src="/images/Arrow 4.png" alt="Arrow" className="w-25 h-auto transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>

        {/* Right Circular Image */}
        <div className="relative w-full md:w-1/2 flex justify-center md:justify-end mt-12 md:mt-0 isolate">
          <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
            <div className="absolute -top-4 -right-2 w-30 h-30 bg-[#FF7171] -z-10 rotate-12" />
            <div className="absolute right-[-80px] top-[-10px] w-[400px] h-[400px] rounded-full  overflow-hidden relative ">
              <Image
                src="/images/team/featurepage1.png"
                alt="Team working"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- Section 2: See how we can help you progress --- */}
      <div className="relative z-10 flex flex-col md:flex-row-reverse items-center ">
        <div className="relative z-20 mt-[-80px] md:right-20">
          <h2 className="text-4xl md:text-5xl lg:text-[40px] text-black font-gerbil leading-tight">
            <span className="relative inline-block px-4 py-1 isolate">
              See
              <div className="absolute inset-0 bg-[#D4F0E0] rounded-[50px] -z-10 scale-110 translate-y-1" />
            </span> how we can<br />
            help you progress
            <div className='absolute top-23 right-[-20px] w-65 -z-10'><img src="images/vector-5.png" alt="" /></div>
          </h2>
          <p className="text-[#1A1A1A]  max-w-md md:ml-auto text-sm font-sans mt-9">
            We add a layer of fearless insights and action that allows change makers to
            accelerate their progress in areas such as brand, design, digital, comms and social research.
          </p>
          <div className="pt-4 flex items-center justify-center md:justify-start group cursor-pointer">
            <span className="text-black pb-1 text-sm font-sans">Read more</span>
            <div className="ml-2">
              <img src="/images/Arrow 4.png" alt="Arrow" className="w-25 h-auto transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>

        {/* Left Circular Image with Triangles */}
        <div className="relative w-full md:w-1/2 flex justify-center md:justify-start md:mt-0 z-10">
          <div className="relative left-[-40px] w-[100px] h-[100px] md:w-[450px] md:h-[450px]">
            {/* Top-Left Triangle */}
            <div
              className="absolute -top-3 -left-30 w-32 h-32 bg-[#FF7171] -z-10 rotate-50"
              style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(-45deg)' }}
            />
            {/* Bottom-Right Triangle (On top of photo) */}
            <div
              className="absolute bottom-10 right-22 w-35 h-35 bg-[#FF7171] z-20"
              style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
            />

            <div className="absolute left-[-120px] top-[-20px] w-full h-full rounded-full overflow-hidden shadow-2xl">
              <Image
                src="/images/team/featurepage2.png"
                alt="Process"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

    </section >
  );
};

export default FeaturePage;
