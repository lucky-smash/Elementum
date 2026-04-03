'use client';

import Image from 'next/image';
import { FC } from 'react';

const Hero: FC = () => {
  const teamMembers = [
    { id: 1, src: '/images/team/member1.png', className: 'bottom-[-130px] left-5 w-32 h-32 md:w-40 md:h-40' },
    { id: 2, src: '/images/team/member2.png', className: 'bottom-[-70px] left-30 w-32 h-32 md:w-40 md:h-40' },
    { id: 3, src: '/images/team/member3.png', className: 'bottom-[-2px] left-90 w-32 h-32 md:w-40 md:h-40' },
    { id: 4, src: '/images/team/member4.png', className: 'bottom-[-150px] left-120 w-32 h-32 md:w-40 md:h-40' },
    { id: 5, src: '/images/team/member5.png', className: 'bottom-[-40px] left-165 w-32 h-32 md:w-40 md:h-40' },
    { id: 6, src: '/images/team/member6.png', className: 'bottom-[-110px] right-90 w-32 h-32 md:w-40 md:h-40' },
    { id: 7, src: '/images/team/member7.png', className: 'bottom-[-10px] right-40 w-32 h-32 md:w-40 md:h-40' },
    { id: 8, src: '/images/team/member8.png', className: 'bottom-[-130px] right-5 w-32 h-32 md:w-40 md:h-40' },
  ];

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center py-15 bg-white px-4 md:px-8 font-gerbil text-black z-40">

      {/* Decorative Vector graphics */}
      {/* Semicircle on the right */}
      <div className="absolute right-20 top-50 z-0 pointer-events-none  w-[80px] h-[80px]">
        <Image
          src="/images/ellipse-736.png"
          alt=""
          width={120}
          height={180}
          className="object-contain"
        />
      </div>

      {/* Squiggly line on the left */}
      <div className="absolute flex flex-row left-0 top-65 z-0 pointer-events-none">
        <div><Image
          src="/images/vector-2510.png"
          alt=""
          width={50}
          height={250}
        /></div>
        <div className='pt-5 scale-y-120 ml-[-15px]'><Image
          src="/images/vector-2511.png"
          alt=""
          width={50}
          height={250}
        /></div>
      </div>

      {/* Floating Team Avatars */}
      {teamMembers.map((member) => (
        <div
          key={member.id}
          className={`absolute rounded-full overflow-hidden z-20  ${member.className}`}
        >
          <Image
            src={member.src}
            alt="Team member"
            fill
            className="object-cover"
          />
        </div>
      ))}

      {/* Hero Headline Content */}
      <div className="relative z-30 flex flex-col items-center text-center max-w-6xl  mt-6 pt-1 space-y-1">

        {/* Consolidated Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-[70px] leading-[1.05] font-gerbil text-black mb-10 px-4">
          The <span className="relative inline-block px-1 isolate">
            thinkers
            <div className="absolute bottom-2 md:bottom-[-20px] right-[-45px] w-[450px] h-[45px] -z-10 ">
              <Image
                src="/images/vector-5.png"
                alt=""
                fill
                className="object-contain"
              />
            </div>
          </span> and <br className="hidden lg:block" />
          doers were <span className="relative inline-block px-10 py-1 isolate">
            changing
            <div className="absolute right-0 left-[29%] inset-y-0 -top-2 -bottom-2 bg-[#FFC2EA] rounded-[100px] -z-10 scale-90" />
          </span> <br className="hidden lg:block" />
          the <span className="relative inline-block  py-1 isolate">
            status
            <div className="absolute inset-0 bg-[#D7EEDD] rounded-[50px] -z-10" />
          </span> Quo with
        </h1>

        {/* Hero description */}
        <p className="text-black text-base md:text-[18px] max-w-[700px] mx-auto text-center font-sans opacity-70 leading-relaxed tracking-tight px-4">
          We are a team of strategists, designers, communicators, and researchers.Together, <br className="hidden md:block" />
          we believe that progress only happens when you refuse to play things safe.
        </p>
      </div>

    </section>
  );
};

export default Hero;
