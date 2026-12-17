import Link from "next/link";
import React from "react";
import { FaLinkedin } from "react-icons/fa6";
const Testimonial = () => {
  const Mentors = [
    {
      imgsrc: "/vinam.jpeg",
      name: "Vinamra Raj",
      html: "<li>Company : Micro1, </li><li>Ex-Amazon,Trialshopy</li><li>Pakage: 28 LPA</li>",
    },
    {
      imgsrc:
        "https://media.licdn.com/dms/image/C4E03AQGqVtl_dozFug/profile-displayphoto-shrink_100_100/0/1633612649547?e=1717632000&v=beta&t=OpyZqADgfjmmdTXI7DnFAyFgHBuyQ_d2UNkIN2aYFus",
      name: "Swapna Sahani",
      html: "<li>Company : Micro1, </li><li>Ex-Amazon,Trialshopy</li><li>Pakage: 23 LPA</li>",
    },
    {
      imgsrc: "/divyanshu.jpeg",
      name: "Deepanshu Kumar Tibrewal",
      html: "<li>Company : BPCL</li><li>KANERIKA</li><li>SMARTCOIN</li><li>EX- Blaze AI</li><li>Ex-Amazon,Trialshopy</li><li>Pakage: 23 LPA</li>",
    },
    {
      imgsrc: "/sara.jpeg",
      name: "Paul Starr",
      html: "<li>Company : Micro1</li><li>Ex-Amazon,Trialshopy</li><li>Pakage: 23 LPA</li>",
    },
    {
      imgsrc:
        "https://media.licdn.com/dms/image/C5603AQG2H9vwX52VFw/profile-displayphoto-shrink_400_400/0/1571775884995?e=1717632000&v=beta&t=rV7qdIZhBlVNDw5IysNRS5VkzHmtMa1CWfPtQDaZG6I",
      name: "Amarjeet chaudhary",
      html: "<li>Company : Micro1, </li><li>Ex-Amazon,Trialshopy</li><li>Pakage: 28 LPA</li>",
    },
  ];
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8 lg:py-16">
          <h2 className="text-center mb-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Our Top Mentors
          </h2>
          <div className="max-w-4xl flex items-center h-auto flex-wrap mx-auto sm:my-32 lg:my-0">
            <div
              id="profile"
              className="w-full lg:w-3/5 rounded-lg lg:rounded-l-lg lg:rounded-r-none shadow-2xl bg-white opacity-75 mx-6 lg:mx-0"
            >
              <div className="p-4 md:p-12 text-center lg:text-left">
                <h1 className="text-3xl font-bold pt-8 lg:pt-0">
                  Abhishek Kumar
                </h1>
                <div className="mx-auto lg:mx-0 w-4/5 pt-3 border-b-2 border-green-500 opacity-25"></div>
                <p className="pt-4 text-base font-bold flex items-center justify-center lg:justify-start">
                  <svg
                    className="h-4 fill-current text-green-700 pr-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9 12H1v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6h-8v2H9v-2zm0-1H0V5c0-1.1.9-2 2-2h4V2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v6h-9V9H9v2zm3-8V2H8v1h4z" />
                  </svg>{" "}
                  Package of 1.08 Cr
                </p>
                <p className="pt-2 text-gray-600 text-xs lg:text-sm flex items-center justify-center lg:justify-start">
                  <svg
                    className="h-4 fill-current text-green-700 pr-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 20a10 10 0 1 1 0-20 10 10 0 0 1 0 20zm7.75-8a8.01 8.01 0 0 0 0-4h-3.82a28.81 28.81 0 0 1 0 4h3.82zm-.82 2h-3.22a14.44 14.44 0 0 1-.95 3.51A8.03 8.03 0 0 0 16.93 14zm-8.85-2h3.84a24.61 24.61 0 0 0 0-4H8.08a24.61 24.61 0 0 0 0 4zm.25 2c.41 2.4 1.13 4 1.67 4s1.26-1.6 1.67-4H8.33zm-6.08-2h3.82a28.81 28.81 0 0 1 0-4H2.25a8.01 8.01 0 0 0 0 4zm.82 2a8.03 8.03 0 0 0 4.17 3.51c-.42-.96-.74-2.16-.95-3.51H3.07zm13.86-8a8.03 8.03 0 0 0-4.17-3.51c.42.96.74 2.16.95 3.51h3.22zm-8.6 0h3.34c-.41-2.4-1.13-4-1.67-4S8.74 3.6 8.33 6zM3.07 6h3.22c.2-1.35.53-2.55.95-3.51A8.03 8.03 0 0 0 3.07 6z" />
                  </svg>
                  Amazon - Berlin, Germany
                </p>
                <ul className="pt-8 text-sm">
                  <li>
                    B.Tech from <strong>NIT Patna</strong>
                  </li>
                </ul>

                <div className="pt-12 pb-8">
                  <Link
                    href="/login"
                    className="bg-black hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full"
                  >
                    Get In Touch
                  </Link>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-2/5">
              <img
                src="/abhishek-1-8.jpeg"
                className="rounded-none lg:rounded-lg shadow-2xl lg:block"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
            {Mentors.map((item, index) => (
              <blockquote
                key={index}
                className="rounded-lg bg-gray-50 p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <img
                    alt={item?.name}
                    src={item?.imgsrc}
                    className="size-14 rounded-full object-cover"
                  />

                  <div>
                    <div className="flex gap-0.5 text-green-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>

                    <p className="mt-0.5 text-lg font-medium text-gray-900">
                      {item?.name}
                    </p>
                    <p>
                      B.Tech from <strong>NIT Patna</strong>
                    </p>
                  </div>
                </div>

                <ul
                  className="mt-4 text-gray-700"
                  dangerouslySetInnerHTML={{ __html: item?.html }}
                ></ul>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonial;
