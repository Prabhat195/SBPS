"use client";
import { useState } from "react";
import Wrapper from "@/components/header/Wrapper";
import Link from "next/link";
import Menu from "./Menu";
import MenuMobile from "./MobileMenu";
import { BsCart } from "react-icons/bs";
import { BiMenuAltRight } from "react-icons/bi";
import { VscChromeClose } from "react-icons/vsc";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [show, setShow] = useState("translate-y-0");

  return (
    <>
      <header
        className={`w-full h-[50px] md:h-[60px] bg-white flex items-center justify-between z-20 sticky top-0 transition-transform duration-300 ${show}`}
      >
        <Wrapper className="h-[60px] flex justify-between items-center">
          <Link href="/" className="flex items-center">
            {/* <h2 className="font-bold text-base sm:text-xl max-w-[240px] md:w-[260px]">
              MentorWhiz
            </h2> */}
            <span className="sr-only">MentorWhiz</span>
            <img
              src="/logo.jpeg"
              className="py-8 max-sm:mt-4 rounded-full h-40"
              alt="MentorWhiz"
            />
            <p className="texl-xl font-bold">ST. BERRY PUBLIC SCHOOL</p>
          </Link>
          <Menu />
          {mobileMenu && <MenuMobile setMobileMenu={setMobileMenu} />}

          <div className="flex items-center gap-2 text-black">
            {/* Mobile icon start */}
            <div className="w-8 md:w-12 h-8 md:h-12 rounded-full flex md:hidden justify-center items-center hover:bg-black/[0.05] cursor-pointer relative -mr-2">
              {mobileMenu ? (
                <VscChromeClose
                  className="text-[16px]"
                  onClick={() => setMobileMenu(false)}
                />
              ) : (
                <BiMenuAltRight
                  className="text-[20px]"
                  onClick={() => setMobileMenu(true)}
                />
              )}
            </div>
            {/* Mobile icon end */}
          </div>
        </Wrapper>
      </header>
    </>
  );
};
export default Header;
