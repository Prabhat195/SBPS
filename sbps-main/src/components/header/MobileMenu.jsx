import React from "react";
import Link from "next/link";

import { data } from "./Menu";

const MenuMobile = ({ setMobileMenu }) => {
  return (
    <ul className="flex flex-col md:hidden font-bold absolute top-[50px] left-0 w-full h-[calc(100vh-50px)] bg-white border-t text-black">
      {data.map((item, index) => {
        return (
          <React.Fragment key={index}>
            <li className="py-4 px-5 border-b">
              <Link
                href={item?.url}
                onClick={() => setMobileMenu(false)}
                className="flex items-center"
              >
                <span className="mr-2 shadow-lg rounded-full bg-gray-100 p-1">
                  {item.icon}
                </span>
                {item.name}
              </Link>
            </li>
          </React.Fragment>
        );
      })}
    </ul>
  );
};

export default MenuMobile;
