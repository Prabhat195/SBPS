import React from "react";
import Image from "next/image";
import { PiStudentDuotone } from "react-icons/pi";

const Studentabout = () => {
  const StudentAboutUs = [
    {
      name: "Ritik",
      desc: "MentorWhiz truly changed the game for me! The internship opportunities opened doors I never thought possible.",
      role: "Web Developer",
    },
    {
      name: "Siddharth Kumar",
      desc: "The 1:1 coaching sessions helped me focus my career goals, and the 24/7 doubt chat support was a lifesaver during crunch times. Highly recommend!",
      role: "IIT Student",
    },
    {
      name: "Anjali Kumari",
      desc: "As a medical aspirant, NEET counselling was difficult, but MentorWhiz made it manageable",
      role: "NEET Aspirant",
    },
    {
      name: "Aarav Raj",
      desc: "I can't thank MentorWhiz enough for the invaluable guidance during my JOSAA counselling. The personalized support helped me secure admission to my dream college.",
      role: "JEE Aspirant",
    },
    {
      name: "Sourav Suman",
      desc: "Internship hunting can be tough, but MentorWhiz made it seamless. The platform connected me with amazing opportunities that kick-started my career.",
      role: "Intern",
    },
    {
      name: "Arjun Saran",
      desc: "Having access to 24/7 doubt chat support was a game-changer for me. No matter the time, I could always get help with my queries.",
      role: "UI/UX",
    },
  ];
  return (
    <>
      <section className="bg-gray-50">
        <div className="text-gray-600 container mx-auto">
          <div className="container px-2 py-4 mx-auto">
            <div className="flex flex-col w-full ">
              <h1 className="mb-4 md:text-[48px] text-[30px] lg:pr-[45vw] font-bold ">
                What our students say <span>about us</span>{" "}
              </h1>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide">
              {StudentAboutUs.map((item, index) => (
                <div key={index} className="flex flex-row ">
                  <div className="p-4 sm:w-[600px] rounded-2xl bg-white w-[280px] ">
                    <div className="flex flex-col items-center justify-center h-full text-center sm:flex-row sm:justify-start sm:text-left">
                      <PiStudentDuotone size={60} />
                      <div className="flex-grow sm:pl-8">
                        <p className="mb-4">{item.desc}</p>
                        <h2 className="text-lg font-medium text-gray-900 title-font">
                          {item.name}
                        </h2>
                        <h3 className="mb-3 text-gray-500">{item.role}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* <div className="px-2 py-1 my-4 lg:py-6 flex justify-center text-black  rounded-[8px] ">
            <Link href={"/login"}>
              <button className="px-6 py-3 bg-black text-white  rounded-[8px]">
                See All
              </button>
            </Link>
          </div> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Studentabout;
