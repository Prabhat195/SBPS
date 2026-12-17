import React from "react";
import Image from "next/image";

const Director = () => {
  return (
    <>
      <section className="overflow-hidden z-10 relative bg-[#F9FAFB] text-gray-600 body-font">
        <div className="container px-5 py-6 mx-auto">
          <div className="flex flex-wrap mx-auto lg:w-full">
            <div className="w-full flex flex-col mt-6 lg:w-1/2 lg:pl-10 lg:py-6 justify-center  md:px-[10vw] ">
              <h1 className="mb-1 text-3xl font-bold text-gray-900 ">
                Director Message
              </h1>

              <p className="leading-relaxed w-[4/5]">
                Saint Berry Public School provides quality education from
                nursery to intermediate without putting much financial burden on
                the parents. We believe that education is the only way by which
                we can improve not only our future but also prove beneficial for
                our country.
              </p>
              <p className="my-2 text-right font-bold text-xl">
                - Prof. Deepak Singh
              </p>
            </div>
            <img
              alt="ecommerce"
              width={500}
              height={250}
              className="w-full h-96 rounded lg:w-1/3"
              src="/director.png"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Director;
