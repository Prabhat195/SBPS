import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <>
      <div className="relative">
        <div
          className="absolute -top-28 lg:-left-24 max-sm:top-[-12rem] max-sm:left-[-8rem] -left-20 w-60 h-60 bg-[#FFA217]"
          style={{
            clipPath: "circle(50% at 50% 50%)",
          }}
        ></div>
      </div>
      <section className="overflow-hidden relative">
        <div className="w-full h-fit">
          <div className="flex flex-col items-center md:flex-row">
            <div className="flex flex-col items-start justify-start h-fit lg:pr-0 p-10 px-[10vw] md:w-1/2">
              <div className="text-5xl sm:text-[60px] flex flex-col  font-bold text-center">
                <div className="flex justify-start text-red-800  ">
                  ST. BERRY PUBLIC SCHOOL
                </div>
              </div>
              <div>
                <div className="font-bold text-yellow-800 sm:text-[16px]">
                  Registered By Bihar Government Since 2016 Upto Class
                  10th.Classes are available from Play Group to 10th.Best Faculty are
                  available for Students.
                </div>
                <div className="text-[#384250] sm:text-[15px]">
                  Situated at Indra Chowk,Near:-Bus
                  Stand,Khutauna,Madhubani,Bihar.
                </div>
              </div>
              <div className="flex flex-row my-4">
                <div className="px-2 py-1 text-black  rounded-[16px] ">
                  <Link href="#">
                    <button className="px-4 py-3 bg-black text-white rounded-[16px]">
                      Become a Creative Student
                    </button>
                  </Link>
                </div>
                <div className="px-2 py-1 text-black  rounded-[16px] ">
                  <Link href="#about">
                    <button className="px-4 py-3 bg-gray-100 text-black  rounded-[16px]">
                      Learn More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="justify-center max-sm:max-w-72 mx-auto max-sm:mt-0 my-10 md:flex h-fit md:w-1/2">
              <img
                alt="Your Image"
                width={600}
                height={400}
                src="/chu-school.jpeg"
                className="grid justify-center z-10 rounded-3xl items-center w-[40vh]"
              />
            </div>
          </div>
        </div>
        <div
          className="absolute -bottom-14 lg:-bottom-20 -right-24 max-sm:w-40 max-sm:h-40 w-64 h-64 bg-[#A422BA]"
          style={{
            clipPath: "circle(50% at 50% 50%)",
          }}
        ></div>
      </section>
    </>
  );
};

export default Hero;
