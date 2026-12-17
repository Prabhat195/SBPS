import React from "react";
import Link from "next/link";
import { MdMoreVert } from "react-icons/md";
import {
  IoNewspaperOutline,
  IoInformationCircle,
  IoCall,
  IoCaretDown,
} from "react-icons/io5";
import { FaInstagram, FaQuestionCircle } from "react-icons/fa";
import { CiHome } from "react-icons/ci";
import { PiChalkboardTeacherLight } from "react-icons/pi";
import { FcPlanner } from "react-icons/fc";
import { RiArticleLine } from "react-icons/ri";

export const data = [
  {
    name: "Home",
    icon: <CiHome />,
    url: "/",
  },
  {
    name: "About Us",
    icon: <PiChalkboardTeacherLight />,
    url: "#about",
  },
  {
    name: "Contact Us",
    icon: <FcPlanner />,
    url: "#contact",
  },
];

const Menu = () => {
  return (
    <>
      <ul className="hidden md:flex items-center gap-8 font-medium text-black">
        {data.map((item, index) => {
          return (
            <React.Fragment key={index}>
              <li className="cursor-pointer inline-block">
                <Link href={item?.url} className="flex items-center">
                  <span className="mr-2 shadow-lg rounded-full bg-gray-100 p-1">{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            </React.Fragment>
          );
        })}
      </ul>
    </>
  );
};

export default Menu;
