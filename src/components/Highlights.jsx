import React from "react";
import HighlightCard from "./HighlightCard";
import aminatou from "../assets/images/aminatou.jpg";
import devfest from "../assets/images/devfest.jpg";
import dataverse from "../assets/images/dataverse.jpg";
const Highlights = () => {
  const [allHighlights, setAllHighlights] = React.useState([
    {
      id: "1",
      date: "Oct 3, 2023",
      title: "GDG Caleb Members Secure 1st Place at Dataverse Hackathon",
      description:
        " GDG Caleb University Members showcased their skills and innovation, taking home 1st place at the Dataverse Hackathon.",
      img: dataverse,
      color: "bg-blk",
      darkBg: true,
      link: "/highlights?highlightId=1",
    },
    {
      id: "2",
      date: "Aug 20, 2023",
      title: "Aminatou Tale wins at African Creativity Award",
      description:
        "Caleb Community-Owned 'Aminatou' impressed the judges and won big at the African Creativity Award.",
      img: aminatou,
      color: "bg-red",
      darkBg: true,
      link: "/highlights?highlightId=2",
    },
    {
      id: "3",
      date: "Mar 10, 2023",
      title: "GDG Caleb University Launch Event",
      description:
        "The GDG Caleb University Launch Event brought students together to celebrate tech, learning, and community.",
      img: devfest,
      color: "bg-yellow",
      darkBg: false,
      link: "/highlights?highlightId=3",
    },
  ]);
  return (
    <>
      <div className="w-full bg-wht px-4 py-16  md:px-8 lg:px-16 ----mt-16 text-black">
        <div
          style={{ letterSpacing: -3 }}
          className=" font-bold text-5xl md:text-6xl lg:text-7xl "
        >
          Recent{" "}
          <span className="und-- relative">
            <span className="relative">Highlights</span>
          </span>{" "}
        </div>
      </div>

      <div className="allHighlights flex flex-col pb-32 gap-6 px-4 md:px-8 lg:px-16 w-full bg-wht">
        {/* <div className="w-full text-white sticky top-8 pt-16">
          <div className="bg-red rounded-4xl h-[65vh] w-full ">
            <div className="Text"></div>
          </div>
        </div>
        <div className="w-full text-white sticky top-8 pt-24">
          <div className="bg-yellow rounded-4xl h-[65vh] w-full ">
            <div className="Text"></div>
          </div>
        </div>
        <div className="w-full text-white sticky top-8 pt-32">
          <div className=" rounded-4xl h-[65vh] w-full "></div>
        </div> */}

        {allHighlights.map((highlight, index) => (
          <HighlightCard
            key={"highlight-card" + index}
            index={index}
            date={highlight.date}
            title={highlight.title}
            description={highlight.description}
            link={highlight.link}
            img={highlight.img}
            color={highlight.color}
            darkBg={highlight.darkBg}
          />
        ))}

        <div>
          <div
            className={`rounded-4xl  min-h-[65vh] lg:h-[64vh] w-full `}
          ></div>
        </div>
      </div>
    </>
  );
};

export default Highlights;
