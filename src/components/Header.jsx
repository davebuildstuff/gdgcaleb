import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import React, { useState } from "react";
import logo from "../assets/images/logo.svg";
import { Link } from "react-router-dom";

const Header = (props) => {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <div className="Header sticky top-0 z-30 bg-blk px-4 py-6 lg:py-0 border-b text-gry border-gry/30 md:px-8 lg:px-16 flex items-center justify-between gap-4 ">
        <img src={logo} alt="" className="logo w-58 md:w-68" />

        <div className="navLinks hidden lg:flex items-center px-4 gap-8 rounded-full font-normal text-sm ">
          <Link to="/">
            <div
              className={`linkText h-20 border-b-3 border-transparent hover:border-white active:border-white/40 duration-300 hover:text-white flex items-center ${
                props.section === 0 ? "text-green font-semibold" : ""
              }`}
            >
              Insights
            </div>
          </Link>
          <Link to="/events">
            <div
              className={`linkText h-20 border-b-3 border-transparent hover:border-white active:border-white/40 duration-300 hover:text-white flex items-center ${
                props.section === 1 ? "text-green font-semibold" : ""
              }`}
            >
              Events
            </div>
          </Link>
          <Link to="/team">
            <div
              className={`linkText h-20 border-b-3 border-transparent hover:border-white active:border-white/40 duration-300 hover:text-white flex items-center ${
                props.section === 2 ? "text-green font-semibold" : ""
              }`}
            >
              {" "}
              Our Team
            </div>
          </Link>
          <Link to="/register">
            <div className="cta flex items-center gap-2 bg-blue hover:brightness-110 duration-200 text-white p-2.5 text-sm px-4 rounded-full">
              Be a Member
            </div>
          </Link>
        </div>

        <Menu
          onClick={() => {
            setMenu(true);
          }}
          className="hamb lg:hidden w-10 h-10 p-2 cursor-pointer hover:bg-gry/30 rounded-full text-white"
        />
      </div>

      <div
        onClick={(e) => {
          if (!e.target.className.includes("SideBar")) {
            setMenu(false);
          }
        }}
        style={{ right: menu ? 0 : "-100vw", opacity: menu ? 1 : 0 }}
        className="SideBar delay-100 duration-400 ease-out flex flex-col fixed right-0 bg-blk z-50 top-0 w-full h-full lg:hidden items-center px-4 font-normal text-xl "
      >
        <div className="sidebar-head w-full p-2 py-8 flex items-center gap-4 justify-between ">
          {" "}
          <p style={{ letterSpacing: 8 }} className="text-xs text-gry">
            MENU
          </p>
          <X
            onClick={() => {
              setMenu(false);
            }}
            className="close rounded-full w-10 h-10 p-2 cursor-pointer hover:bg-gry/30"
          />
        </div>
        <Link className="w-full" to="/">
          <div
            className={`linkText gap-4 hover:gap-6 w-full py-6  border-b border-gry hover:border-white active:border-white/40 duration-300 hover:text-white flex items-center ${
              props.section === 0 ? "text-green font-semibold" : ""
            }`}
          >
            <ArrowUpRight />
            Insights
          </div>
        </Link>
        <Link className="w-full" to="/events">
          <div
            className={`linkText gap-4 hover:gap-6 w-full py-6  border-b border-gry hover:border-white active:border-white/40 duration-300 hover:text-white flex items-center ${
              props.section === 1 ? "text-green font-semibold" : ""
            }`}
          >
            <ArrowUpRight />
            Events
          </div>
        </Link>
        <Link className="w-full" to="/team">
          <div
            className={`linkText gap-4 hover:gap-6 w-full py-6  border-b border-gry hover:border-white active:border-white/40 duration-300 hover:text-white flex items-center ${
              props.section === 2 ? "text-green font-semibold" : ""
            }`}
          >
            {" "}
            <ArrowUpRight />
            Our Team
          </div>
        </Link>
        <Link className="w-full mt-auto" to="/register">
          <div className="cta flex mt-6 mb-10 w-full text-center justify-ceer text-[1rem] justify-between items-center gap-2 bg-blue hover:brightness-110 duration-200 text-white p-2.5 pl-6 rounded-full">
            Be a Member <ArrowRight className="w-10 h-10 bg-wht text-blue rounded-full p-2" />
          </div>
        </Link>
      </div>
    </>
  );
};

export default Header;
