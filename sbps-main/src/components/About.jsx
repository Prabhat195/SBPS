import React from "react";
import Image from "next/image";

const AboutUs = () => {
  return (
    <>
      <section
        id="about"
        className="overflow-hidden z-10 relative bg-[#F9FAFB] text-gray-600 body-font"
      >
        <div className="container px-5 py-6 mx-auto">
          <div className="flex flex-wrap mx-auto lg:w-full">
            <Image
              alt="ecommerce"
              width={500}
              height={250}
              className="w-full h-83 rounded lg:w-1/2"
              src="/33045.webp"
            />
            <div className="w-full flex flex-col mt-6 lg:w-1/2 lg:pl-10 lg:py-6 justify-center  md:px-[10vw] ">
              <h1 className="mb-1 text-3xl font-bold text-gray-900 ">
                About Us
              </h1>

              <p className="leading-relaxed w-[4/5] font-small">
                Saint Berry Public School provides quality education from
                nursery to intermediate without putting much financial burden on
                the parents. We believe that education is the only way by which
                we can improve not only our future but also prove beneficial for
                our country.Our Core Aspiration is to provide an Educational
                Excellence, in that every student makes a positive difference
                during the time with us. In expecting Excellence we ensure that
                children enjoy school in a happy, safe and secure atmosphere
                designed to fulfill their potential.
              </p>
              <div id="contact"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
