import React, { useRef } from "react";
import logo from "../assets/images/logo.svg";
import { Calendar, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
const Register = () => {
  const [genderDropdownOpen, setGenderDropdownOpen] = React.useState(false);
  const [statusDropdownOpen, setStatusDropdownOpen] = React.useState(false);
  const [gender, setGender] = React.useState("");
  const [status, setStatus] = React.useState("");
  const calendarInput = useRef(null);
  return (
    <>
      <div className="form-main w-full flex items-center flex-col p-8 px-4 md:px-8 lg:p-16">
        <Link to="/" className="w-full max-w-187.5 flex flex-col items-center justify-center mb-8 md:mb-16">
        <span style={{letterSpacing: 4}} className="text-sm mb-4">GO HOME</span>
          <img src={logo} alt="" className="logo max-w-100 w-[80%]" />
        </Link>
        <div
          className="Form-Pad flex flex-col items-center w-full max-w-187.5 my-8 md:p-8 py-8 md:mb-16
       rounded-3xl border border-gray-600/30"
        >
          <div className="titles max-w-137.5 text-center flex gap-2 flex-col items-center">
            <p className=" text-3xl">
              Welcome to Google Developer Groups, <b>Caleb University</b>
            </p>
            <p className=" text- text-gray-600">
              A community where new members, current members, and alumni grow,
              build, and create impact through technology.
            </p>
          </div>

          <form action="" className="Form max-w-187.5 w-full grid gap-4 pt-8">
            <div className="input w-full hover:bg-gry/5 px-3 duration-150 flex flex-col items-start border-b-2 py-3 border-gray-600/30 rounded-lgbg-blk text-wht">
              <label htmlFor="fullName" className=" text-sm mb-2 font-medium">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                className="w-full  outline-none placeholder:text-gray-600 border-none  bg-none"
                placeholder="Divine Ikubor"
              />
            </div>
            <div className="input w-full hover:bg-gry/5 px-3 duration-150 flex flex-col items-start border-b-2 py-3 border-gray-600/30 rounded-lgbg-blk text-wht">
              <label htmlFor="email" className=" text-sm mb-2 font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full  outline-none placeholder:text-gray-600 border-none  bg-none"
                placeholder="divineikubor@gmail.com"
              />
            </div>
            <div
              tabIndex={0}
              onFocus={() => {
                setGenderDropdownOpen(true);
              }}
              onBlur={() => {
                setGenderDropdownOpen(false);
              }}
              className="input w-full hover:bg-gry/5 px-3 duration-150 selection relative  flex flex-col items-start border-b-2 py-3 border-gray-600/30 rounded-lgbg-blk text-wht"
            >
              <label
                htmlFor="gender"
                className=" text-sm mb-2 font-medium flex items-center gap-4 justify-between"
              >
                Gender
              </label>
              <div className="w-full flex items-center gap-4  justify-between">
                <p
                  className={`selectedOption capitalize ${
                    gender ? "text-white" : "text-gray-600"
                  }`}
                >
                  {gender ? gender : "Select Gender"}
                </p>
                <ChevronDown
                  size={10}
                  className="w-10 h-10 p-2 rounded-full duration-150 cursor-pointer hover:bg-gray-600/30"
                />
              </div>
              <div
                style={
                  genderDropdownOpen
                    ? {
                        transform: "scale(1, 1)",
                        opacity: 1,
                        overflow: "hidden",
                      }
                    : {
                        transform: "scale(0, 0.7)",
                        opacity: 0,
                        overflow: "hidden",
                      }
                }
                className="dropdown z-20 rounded-2xl w-full duration-200 origin-top ease-out delay-75 absolute backdrop-blur-sm mt-24 left-0 top-0 bg-gry/15   "
              >
                <div
                  onClick={() => {
                    setGender("male");
                  }}
                  className="option w-full text-left hover:bg-gry/15 duration-150 cursor-pointer p-2 "
                >
                  Male
                </div>
                <div
                  onClick={() => {
                    setGender("female");
                  }}
                  className="option w-full text-left hover:bg-gry/15 duration-150 cursor-pointer p-2 "
                >
                  Female
                </div>
              </div>
            </div>
            <div className="input w-full hover:bg-gry/5 px-3 duration-150 flex flex-col items-start border-b-2 py-3 border-gray-600/30 rounded-lgbg-blk text-wht">
              <label htmlFor="number" className=" text-sm mb-2 font-medium">
                Whatsapp Number
              </label>
              <input
                type="tel"
                id="number"
                className="w-full  outline-none placeholder:text-gray-600 border-none  bg-none"
                placeholder="08123456789"
              />
            </div>
            <div className="input w-full hover:bg-gry/5 px-3 duration-150 flex flex-col items-start border-b-2 py-3 border-gray-600/30 rounded-lgbg-blk text-wht">
              <label htmlFor="birthday" className=" text-sm mb-2 font-medium">
                Birthday
              </label>
              <div className="w-full flex items-center  justify-between gap-4">
                <input
                  ref={calendarInput}
                  type="date"
                  id="birthday"
                  className="w-full  outline-none placeholder:text-gray-600 border-none  bg-none"
                  placeholder="08123456789"
                />
                <label
                  onClick={() => {
                    calendarInput.current.showPicker();
                  }}
                  htmlFor="birthday"
                  className=" text-sm mb-2 font-medium"
                >
                  <Calendar />
                </label>
              </div>
            </div>

            <div className="input w-full hover:bg-gry/5 px-3 duration-150 flex flex-col items-start border-b-2 py-3 border-gray-600/30 rounded-lgbg-blk text-wht">
              <label htmlFor="path" className=" text-sm mb-2 font-medium">
                Chosen Path
              </label>
              <div className="selection-box py-2 flex gap-2 items-center">
                <input
                  type="checkbox"
                  id="path"
                  className="outline-none placeholder:text-gray-600 border-none  bg-none"
                  placeholder="divineikubor@gmail.com"
                />
                Software Development
              </div>
              <div className="selection-box py-2 flex gap-2 items-center">
                <input
                  type="checkbox"
                  id="path"
                  className="outline-none placeholder:text-gray-600 border-none  bg-none"
                  placeholder="divineikubor@gmail.com"
                />
                Data Science
              </div>
              <div className="selection-box py-2 flex gap-2 items-center">
                <input
                  type="checkbox"
                  id="path"
                  className="outline-none placeholder:text-gray-600 border-none  bg-none"
                  placeholder="divineikubor@gmail.com"
                />
                Design
              </div>
              <div className="selection-box py-2 flex gap-2 items-center">
                <input
                  type="checkbox"
                  id="path"
                  className="outline-none placeholder:text-gray-600 border-none  bg-none"
                  placeholder="divineikubor@gmail.com"
                />
                Cyber Security
              </div>
            </div>


               <div
              tabIndex={1}
              onFocus={() => {
                setStatusDropdownOpen(true);
              }}
              onBlur={() => {
                setStatusDropdownOpen(false);
              }}
              className="input w-full hover:bg-gry/5 px-3 duration-150 selection relative  flex flex-col items-start border-b-2 py-3 border-gray-600/30 rounded-lgbg-blk text-wht"
            >
              <label
                htmlFor="status"
                className=" text-sm mb-2 font-medium flex items-center gap-4 justify-between"
              >
                Student Status
              </label>
              <div className="w-full flex items-center gap-4  justify-between">
                <p
                  className={`selectedOption capitalize ${
                    status ? "text-white" : "text-gray-600"
                  }`}
                >
                  {status ? status : "Select Status"}
                </p>
                <ChevronDown
                  size={10}
                  className="w-10 h-10 p-2 rounded-full duration-150 cursor-pointer hover:bg-gray-600/30"
                />
              </div>
              <div
                style={
                  statusDropdownOpen
                    ? {
                        transform: "scale(1, 1)",
                        opacity: 1,
                        overflow: "hidden",
                      }
                    : {
                        transform: "scale(0, 0.7)",
                        opacity: 0,
                        overflow: "hidden",
                      }
                }
                className="dropdown z-20 rounded-2xl w-full duration-200 origin-top ease-out delay-75 absolute backdrop-blur-sm mt-24 left-0 top-0 bg-gry/15   "
              >
                <div
                  onClick={() => {
                    setStatus("current student");
                  }}
                  className="option w-full text-left hover:bg-gry/15 duration-150 cursor-pointer p-2 "
                >
                  Current Student
                </div>
                <div
                  onClick={() => {
                    setStatus("alumni");
                  }}
                  className="option w-full text-left hover:bg-gry/15 duration-150 cursor-pointer p-2 "
                >
                  Alumni
                </div>
              </div>
            </div>

                <div className="duration-300 mt-4 text-sm ease-out origin-bottom w-full relative flex justify-end gap-2">
                            <button type="reset"
                              
                              className=" bg-gry/15 hover:bg-gry/30 text-white cursor-pointer hover:opacity-100 opacity-90 p-4 py-2 w-max rounded-lg font-semibold duration-200"
                            >
                              Clear form
                            </button>
                            <button type="submit"
                              
                              className=" bg-wht hover:bg-yellow  cursor-pointer text-blk p-4 py-2 w-max rounded-lg font-semibold duration-200"
                            >
                              Register
                            </button>
                          </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
