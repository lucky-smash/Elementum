'use client';

import Image from 'next/image';
import { FC } from 'react';

const FeaturePage: FC = () => {
  return (
    <section className="relative w-full py-50 px-4 md:px-16 bg-white overflow-hidden font-gerbil top-[100px] bottom-[-100px] ">

      {/* --- Section 1: Tomorrow should be better than today --- */}
      <div className="relative z-10 flex flex-col md:flex-row items-center min-h-[500px] mb-30">
        {/* {FeaturepageArrow} - Restored and Positioned */}
        <div className="absolute right-[-65px] bottom-[-290px] w-[1000px] h-auto z-0 pointer-events-none opacity-90" >
          <img src="/images/featurepageArrow1.png" alt="" />
        </div>
        <div className=" z-20">
          <h2 className="text-xl md:text-xl lg:text-[30px] text-black leading-[1.1] font-gerbil">
            Tomorrow should <br />
            <div className='relative'><img src="/images/vector-5.png" alt="vector" width={100} /></div>
            <span className="relative py-1 z-0">
              be better than today
              <div className="absolute top-[-1] right-0 w-25 h-10 bg-[#D4F0E0] rounded-[50px] z-0 scale-x-120" />
            </span>

          </h2>
          <p className="text-[#1A1A1A] opacity-70 max-w-xl text-lg mx-auto md:mx-0 font-sans">
            We are a team of strategists, designers, communicators, and researchers.
            Together, we believe that progress only happens when you refuse to play things safe.
          </p>
          <div className="pt-4 flex items-center justify-center md:justify-start group cursor-pointer">
            <span className="text-black border-b-2 border-black pb-1 text-lg font-sans">Read more</span>
            <div className="ml-2 w-10 h-[2px] bg-black relative">
              <div className="absolute right-0 -top-[3px] border-t-2 border-r-2 border-black w-2 h-2 rotate-45 transform" />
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
        <div className="w-full  text-center  z-20 ">
          <h2 className="text-4xl md:text-5xl lg:text-[30px] text-black  font-gerbil">
            See how we can<br />
            help you progress
            <div className="absolute w-50 h-20 top-10 right-10 bg-[#D4F0E0] rounded-[50px] -z-10" />
          </h2>
          <p className="text-[#1A1A1A] opacity-70 max-w-md md:ml-auto text-lg font-sans">
            We add a layer of fearless insights and action that allows change makers to
            accelerate their progress in areas such as brand, design, digital, comms and social research.
          </p>
          <div className="pt-4 flex items-center justify-center md:justify-end group cursor-pointer">
            <span className="text-black border-b-2 border-black pb-1 text-lg font-sans">Read more</span>
            <div className="ml-2 w-10 h-[2px] bg-black relative">
              <div className="absolute right-0 -top-[3px] border-t-2 border-r-2 border-black w-2 h-2 rotate-45 transform" />
            </div>
          </div>
        </div>

        {/* Left Circular Image */}
        <div className="relative w-full md:w-1/2 flex justify-center md:justify-start  md:mt-0 z-10">
          <div className="relative w-[100px] h-[100px] md:w-[400px] md:h-[400px]">
            <div className="w-full h-full rounded-full shadow-2xl overflow-hidden relative ">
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

    </section>
  );
};

export default FeaturePage;
