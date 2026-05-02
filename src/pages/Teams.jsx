import React, { useState, useEffect } from "react";
import john from "../assets/images/john.webp";
import david from "../assets/images/david-wht.png";
import george from "../assets/images/george.jpg";
import dein from "../assets/images/dein.webp";
import stella from "../assets/images/stella.webp";
import nelson from "../assets/images/nelson.webp";
import MemberCard from "../components/MemberCard";

const Teams = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentName, setCurrentName] = useState();
  const [currentRole, setCurrentRole] = useState();
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const teamMembers = [
    {
      image: john,
      name: "John Adebule",
      role: "Organizer",
      zodiac: "Leo",
      linkedin: "https://linkedin.com/in/johndoe",
      website: "https://johndoe.dev",
    },
    {
      image: dein,
      name: "Dein Tyger",
      role: "Co-Organizer",
      zodiac: "Pisces",
      linkedin: "https://linkedin.com/in/deinwilliams",
      website: "https://deinwilliams.ai",
    },
    {
      image: david,
      name: "Okoh David ",
      role: "Frontend Lead",
      zodiac: "Sagittarius",
      linkedin: "https://linkedin.com/in/davidsmith",
      website: "https://davidsmith.design",
    },
    {
      image: george,
      name: "Ukoh-Godwin George",
      role: "Backend Lead",
      zodiac: "Aquarius",
      linkedin: "https://linkedin.com/in/georgejohnson",
      website: "https://georgejohnson.tech",
    },

    {
      image: stella,
      name: "Stella Azum",
      role: "Data/ML/AI Lead",
      zodiac: "Cancer",
      linkedin: "https://linkedin.com/in/stellabrown",
      website: "https://stellabrown.pm",
    },
    {
      image: nelson,
      name: "Nelson Mmuoghalu",
      role: "Cybersecurity Lead | Project Innovator",
      zodiac: "Taurus",
      linkedin: "https://linkedin.com/in/nelsondavis",
      website: "https://nelsondavis.ops",
    },
  ];

  return (
    <>
      <div className="w-full flex flex-col items-center px-4 py-16 md:px-8 lg:px-16 text-wht">
        <p style={{ letterSpacing: 8 }} className="text-xs pb-4">
          MEET THE AMAZING TEAM
        </p>

        <div
          style={{ letterSpacing: -4 }}
          className="font-bld max-w-200 text-center justify-center text-6xl md:text-7xl lg:text-8xl mb-16"
        >
          We are here to guide{" "}
          <span className="und relative">
            <span className="relative font-bold">you</span>
          </span>
          .
        </div>
      </div>

      <div className="AllMembers grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2  w-full px-4 md:px-8 lg:px-16 pb-16">
        <div className="p-2 px-4 rounded-lg ">
          <h3 className=" font-semibold mb-1 max-w-full wrap-break-word">
            Behind the Community
          </h3>
          <p className="text-sm text-gray-600 mb-2 max-w-full wrap-break-word">
            Meet the team behind the scenes, building, growing, and shaping our
            GDG community through collaboration, learning, and a shared passion
            for technology.
          </p>

          {/* <div style={{top}} className="NameChip bg-black/70 noisy w-max min-w-40 border border-gry/30 fixed p-2 px-4 rounded-lg ">
         <h3 className=" font-semibold ">David OKoh</h3>
        <p className="text-sm text-gray-600">Frontend Lead</p>

       </div> */}
        </div>
        {teamMembers.map((member, index) => (
          <div
            onMouseOver={() => {
              setCurrentName(member.name);
              setCurrentRole(member.role);
            }}
            onMouseOut={() => {
              setCurrentName("");
              setCurrentRole("");
            }}
            key={"member" + index}
            className="MemberCardPad w-full cursor-dot"
          >
            <MemberCard
              image={member.image}
              name={member.name}
              role={member.role}
              zodiac={member.zodiac}
              linkedin={member.linkedin}
              website={member.website}
            />
          </div>
        ))}
      </div>

      <div
        style={{
          left: mousePosition.x + 10,
          top: mousePosition.y + 10,
          pointerEvents: "none",
          opacity: currentName ? 1 : 0,
        }}
        className="NameChip duration-200 ease-out bg-black/60 backdrop-blur noisy w-max min-w40 ml-7 border border-gry/30 fixed shadow-2xl shadow-blk/60 p-1.5 px-3 rounded-lg z-50"
      >
        <h3 className="font-semibold text-white text-sm">{currentName}</h3>
        <p className="text-xs text-gray-300">{currentRole}</p>
      </div>

      
    </>
  );
};

export default Teams;
