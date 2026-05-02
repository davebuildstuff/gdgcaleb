import React, { useState } from "react";
import logo from "../assets/images/logo-blk.svg";
import { Link } from "react-router-dom";
import { Instagram, Linkedin, Twitter } from "lucide-react";
const Footer = () => {
  const [year, setYear]= useState( new Date().getFullYear())
  return (
    <div className="Footer w-full flex flex-col md:flex-row justify-between items-center  bg-wht text-blk border-t border-gry/30 py-8 px-4 gap-6 md:px-8 lg:px-16">
      {/* <div className="col1 flex flex-col items-start gap-4"> */}
        <img src={logo} className="max-w-70 md:max-w-85" />

       <div className="flex flex-col gap-4 md:items-end">
         <div className="socials flex items-center justify-center gap-3">
          <Instagram  className="w-8 h-8 text-wht bg-gry cursor-pointer p-2 rounded-full overflow-visible" />
          <Twitter  className="w-8 h-8 text-wht bg-gry cursor-pointer p-2 rounded-full overflow-visible" />
          <Linkedin className="w-8 h-8 text-wht bg-gry cursor-pointer p-2 rounded-full overflow-visible" />
        </div>
        <p className=" text-xs text-gry max-w-137.5">
         Copyright &copy; {year} GDG Caleb University. All Rights Reserved. 
        </p>
       </div>
      {/* </div> */}
    </div>
  );
};


export default Footer;
