import React from "react";
import rightArrBlk from "../assets/images/right-arr-blk.svg";
import rightArrWht from "../assets/images/right-arr.svg";
import { Calendar } from "lucide-react";
const HighlightCard = (props) => {
  return (
    <div
      style={{ paddingTop: 64 * props.index }}
      className={`CardPad w-full ${
        props.darkBg ? "text-white" : "text-blk"
      } sticky top-8`}
    >
      <div
        className={`MainCard rounded-4xl min-h-[65vh] lg:h-[64vh] w-full flex flex-col lg:flex-row p-3 justify-between  ${
          props.color ? props.color : "bg-blk"
        } `}
      >
        <div className="Texts text-inherit p-6 px-8 flex flex-col gap-4 h-full max-w-187.5">
          <div style={{letterSpacing:3}} className="date flex items-center gap-2 font-semibold  opacity-60 uppercase text-xs"><Calendar size={18} /> {props.date}</div>
          <div className="title font- text-4xl md:text-5xl lg:text-6xl">
            {props.title}
          </div>
          <div className="description max-w-137.5 leading-relaxed opacity-80 text-sm">
            {props.description}
          </div>
          <a href={props.link} className="w-max">
            <div className="read-more hover:bg-white/5 mt-2 duration-300 p-3 textsm flex items-center w-max font-medium border">
              Read More
              <img
                src={props.darkBg ? rightArrWht : rightArrBlk}
                alt="&rarr;"
                className="ml-2"
              />
            </div>
          </a>
        </div>
        <div
          style={{ backgroundImage: `url(${props.img})` }}
          className="cover-img border border-gry/10 w-full min-h-100 bg-cover bg-no-repeat lg:max-w-137.5 rounded-3xl h-full bg-[#ebebeb]/15"
        ></div>
      </div>
    </div>
  );
};

export default HighlightCard;
