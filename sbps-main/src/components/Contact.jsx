import React from "react";
import { TbPhoneCall } from "react-icons/tb";
import { MdOutlineMailOutline } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Contact = () => {
  return (
    <>
      <div className="flex max-sm:flex-col gap-2 sm:px-6 sm:container mx-auto">
        <section className="overflow-hidden relative bg-black p-8 text-white md:w-1/3">
          <h1 className="text-2xl font-semibold font-serif mt-2">Contact Us</h1>
          <p className="text-[#C9C9C9] my-4">
            ST. BERRY PUBLIC SCHOOL, Creating Better Future of Country!
          </p>
          <div
            className="absolute top-32 -left-10 w-20 h-20 bg-[#FD016A]"
            style={{
              clipPath: "circle(50% at 50% 50%)",
            }}
          ></div>
          <div className="space-y-4 my-24">
            <div className="flex items-center gap-4">
              <TbPhoneCall size={24} />
              <span>9955737061, 9110187012</span>
            </div>
            <div className="flex items-center gap-4">
              <MdOutlineMailOutline size={24} />
              <span>dks.sbps@gmail.com</span>
            </div>
            <div className="flex items-center gap-4">
              <CiLocationOn size={45} />
              <span>
                Jaynagar Road,Near:-Bus Stand
                Khutauna,Pin:-847227,Madhubani,Bihar.
              </span>
            </div>
          </div>
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/dks.sbps"
              className="rounded-full p-2 text-white bg-[#F6AF03]"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100094103277192&mibextid=ZbWKwL"
              className="rounded-full p-2 text-black bg-white"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.youtube.com/@SBP_SCHOOL"
              className="rounded-full p-2 text-white bg-[#F6AF03]"
            >
              <FaYoutube />
            </a>
          </div>
          <div
            className="absolute -bottom-20 max-sm:right-5 right-20 w-40 h-40 bg-[#FFA217]"
            style={{
              clipPath: "circle(50% at 50% 50%)",
            }}
          ></div>
        </section>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.6372538683013!2d86.39316637490016!3d26.499622076895847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ee85878b40475b%3A0xe98983f9f5dc0009!2sST.%20BERRY%20PUBLIC%20SCHOOL%20Khutauna%20%22Madhubani%22!5e0!3m2!1sen!2sin!4v1713978596462!5m2!1sen!2sin"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          className="sm:w-[800px] sm:h-[550px] min-h-[400px]"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </>
  );
};

export default Contact;
