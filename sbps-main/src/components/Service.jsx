import React from "react";
import { FaArrowsDownToPeople } from "react-icons/fa6";

const Service = () => {
  const OurServices = [
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "Having Well Facilitied Hostel",
      description:
        "We have Well Furnishned Hostel Rooms with 24 x 7 hour care of your Child by Qualified Teachers.Having R.O Purified Drinking Water Supply Everytime With Nutritious food provide to Hostel Students. ",
    },
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "Well Equipped Computer Lab",
      description:
        "We Started Computer Lab For Every Class Students For Better Learning Expriences.",
    },
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "24 x 7 Treatment Facilities",
      description:
        " Free Treatment available for Students by Best Doctors For Hostel And Day Scholar Students. ",
    },
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "CCTV CAMERA FACILITIES",
      description:
        "Experience personalized guidance and support with our CCTV CAMERA FACILITIES sessions.",
    },
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "TRANSPORTATION FACILITIES",
      description:
        "Navigate the TRANSPORTATION FACILITIES process with expert guidance to select best college to acheive your goals and aspirations.",
    },
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "PLAYGROUND AVAILABLE ",
      description:
        "Gain clearity and confidence through PLAYGROUND AVAILABLE sessions tailored to your doctor career by doctors.",
    },
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "Career Opportunity",
      description:
        "Unlock hands-on experience and valuable skills with our internship opportunities, designed to accelerate your professional growth.",
    },
    {
      icon: <FaArrowsDownToPeople size={50} />,
      title: "24 x 7 Doubt Chat Support",
      description:
        "Get instant help and clarity with our 24/7 doubt chat support, ensuring your questions are addressed anytime, anywhere.",
    },
    
  ];
  return (
    <>
      <div className="container mx-auto">
        <div>
          <div className="font-bold text-[32px] flex justify-center">
            Our Services
          </div>
          <div className="grid grid-cols-1 text-black sm:grid-cols-2 lg:grid-cols-3 ">
            {OurServices.map((item, index) => (
              <div
                key={index}
                className="flex bg-gray-50 mx-auto shadow-xl sm:p-4 p-2 rounded-3xl flex-col items-start w-[280px] md:w-[360px] justify-start sm:mx-2 my-4 space-y-2 text-black"
              >
                <div className="my-4">{item?.icon}</div>
                <p className="text-[22px] font-medium">{item.title}</p>
                <p className="text-[16px]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Service;
