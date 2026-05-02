import React from "react";
import { Linkedin, Globe } from "lucide-react";

const MemberCard = ({ image, name, role, zodiac, linkedin, website }) => {
  return (
    <div
      style={{ backgroundImage: `url("${image}")`, aspectRatio: "1/1.3" }}
      className="MemberCard bg-gry/30 opacity-80 hover:opacity-100 grayscale-100 hover:grayscale-0 duration-500 text-white overflow-hidden bg-no-repeat bg-cover bg-center flex flex-col justify-end"
    >
      <div className="">

        <div
          style={{ backgroundImage: "linear-gradient(transparent, #0e0e0eee, #0e0e0e )" }}
          className="info-plate duration-500  p-4 flex flex-col "
        >
<div className="Personal-info lg:invisible pt-7 -mb-1">
    <p className=" font-semibold">{name}</p>
    <p className="text-gray">{role}</p>
</div>
         <div className="extra-info w-full justify-between items-end flex gap-3">
             {zodiac && (
            <p className="bg-wht text-blk text-xs rounded-full p-1 px-2">
              {" "}
              {zodiac}
            </p>
          )}

          <div className="socials flex items-center gap-2">
            {linkedin && (
              <div className="w-10 h-10 text-wht bg-wht/10 backdrop-blur-sm border border-gry/30 shadow-xl flex items-center justify-center shrink-0 rounded-full hover:bg-wht hover:text-blk duration-300">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                >
                  <Linkedin size={20} />
                </a>
              </div>
            )}
            {website && (
              <div className="w-10 h-10 text-wht bg-wht/10 backdrop-blur-sm border border-gry/30 shadow-xl flex items-center justify-center shrink-0 rounded-full hover:bg-wht hover:text-blk duration-300">
                <a
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                >
                  <Globe size={20} />
                </a>
              </div>
            )}
          </div>
         </div>
        </div>
      </div>
    </div>
  );
};

export default MemberCard;
