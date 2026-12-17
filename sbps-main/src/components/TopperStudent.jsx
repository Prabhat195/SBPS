"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function TopperStudent() {
  const Column2 = ({ imageName, text, text2, text3 }) => (
    <>
      <div className="flex flex-col w-fit mb-4 m-0 text-gray-900 border-[2px] rounded-[20px] mx-4">
        <div className="flex ">
          <img
            width={340}
            height={277}
            src={`/${imageName}`}
            alt="random imgee"
            className="rounded-[20px] max-h-[277px] min-w-[300px] w-full "
          />
        </div>
        <div className="px-2 pb-4">
          <div className="mt-1 pt-4 text-[22px] font-bold justify-start flex  ">
            {text}
          </div>
          <div className=" text-[12px] text-[#4F4F4F] font-serif justify-start flex  ">
            {text2}
          </div>
          <div className=" text-[12px] text-[#4F4F4F] font-serif justify-start flex  ">
            {text3}
          </div>
        </div>
      </div>
        
    </>
  );

  return (
    <>
      <div className="container mx-auto">
        <div className="flex px-4  items-center sm:items-start sm:justify-start justify-center text-[32px] font-serif font-bold py-6">
          Our Topper Students
        </div>
        <div className="flex max-sm:flex-col my-4">
          {/* <div className="flex flex-row "> */}

          <section className="mx-auto">
            <Column2
              imageName="chu-prabhat.jpeg"
              text="Prabhat Kumar"
              text2="NIT Patna"
              text3="Khutauna"
            />
          </section>
          <section className="mx-auto">
            <Column2
              imageName="aditya-bh.jpeg"
              text="Aditya Kumar"
              text2="IIT Patna"
              text3="Arrah"
            />
          </section>
          <section className="mx-auto">
            <Column2
              imageName="image.png"
              text="Vivek Jaiswal"
              text2="CIMAGE College Patna"
              text3="Khutauna"
            />
          </section>
          <section className="mx-auto">
            <Column2
              imageName="image copy.png"
              text="Vivek Kumar"
              text2=" Patna University"
              text3="Khutauna"
            />
          </section>
          {/* <section className="">
            <Column2
              imageName="Supriya-student.jpeg"
              text="Supriya"
              text2="NEET Aspirant"
              text3="Hajipur"
            />
          </section>
          <section className="">
            <Column2
              imageName="Devansh-student.jpeg"
              text="Dev ansh"
              text2="IIT JEE Aspirant"
              text3="Hajipur"
            />
          </section>
          <section className="">
            <Column2
              imageName="KrishKumar-student.jpeg"
              text="Krish Kumar"
              text2="Jee Mains"
              text3="Rajnagar"
            />
          </section> */}
          {/* <section className="">
            <Column2
              imageName="man1.svg"
              text="Esther Howard"
              text2="Simple Reflex Agents"
              text3="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt "
            />
          </section> */}
          {/* <section className="">
            <Column2
              imageName="man1.svg"
              text="Esther Howard"
              text2="Simple Reflex Agents"
              text3="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt "
            />
          </section> */}
          {/* <section className="">
            <Column2
              imageName="man1.svg"
              text="Esther Howard"
              text2="Simple Reflex Agents"
              text3="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt "
            />
          </section> */}
          {/* <section className="">
            <Column2
              imageName="man1.svg"
              text="Esther Howard"
              text2="Simple Reflex Agents"
              text3="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt "
            />
          </section> */}
        </div>
        {/* <div className="px-2 py-1 my-4 flex justify-center text-black  rounded-[8px] ">
          <Link href={"/login"}>
            <button className="px-6 py-3 bg-black text-white  rounded-[8px]">
              See All
            </button>
          </Link>
        </div> */}
      </div>
    </>
  );
}
