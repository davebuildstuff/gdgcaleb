import React from "react";

const PathCard = ({
  title,
  Icon,
  index,
  description,
  chips,
  tracks,
  section,
}) => {
  return (
    <>
      {/* DISPLAYS FOR TABLET AND DESKTOP SCREENS */}

      <div
        style={{ overflow: "hidden" }}
        className={`PathCard DESKTOP CARD lg:flex w-full hidden border border-gry h-full rounded-4xl `}
      >
        <div
          style={{ writingMode: "vertical-rl", letterSpacing: 4 }}
          className="VerticalTitle duration-300 w-22.5 flex items-center h-full gap-6 px-10 bg-gry text-wht  text-2xl p-8 border-r "
        >
          <div
            style={{ transform: "rotate(90deg)" }}
            className="course-icon shrink-0 w-12 h-12 bg-white text-blk rounded-full flex items-center justify-center"
          >
            <Icon className="shrink-0" size={32} />
          </div>
          {title.toUpperCase().replace(" ", " ")}
        </div>

        <div
          style={{
            overflowY: "scroll",
            opacity: section == index ? 1 : 0,
            transform: section == index ? "translateX(0)" : "translateX(140px)",
          }}
          className="Path-info duration-500 shrink-0 min-h-100 max-w-137.5 p-6 md:p-10"
        >
          <div className="path-title flex items-center gap-4 font-semibold text-2xl mb-2">
            <Icon className="shrink-0" size={28} />
            {title}
          </div>
          <div className="path-description pt-4 text-gray leading-relaxed">
            {description}

          </div>

          <div className="AllChips w-full flex flex-wrap gap-2 py-2 mt-4 text-xs ">
            {chips.map((chip, index) => (
              <div
                key={"chip2" + index}
                className="chip p-2 bg-gry/15 px-4 rounded-full "
              >
                {chip}
              </div>
            ))}
          </div>

          <p className=" py-4 pt-8 text-sm font-semibold">SPECIALTY TRACKS</p>
          <ul className="allTracks list-disc list-inside leading-relaxed text-sm">
            {tracks.map((track, index) => (
              <li key={"track" + index} className="list-disc py-1">
                {track}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* DISPLAYS FOR MOBILE SCREENS */}
      <div
        style={{ overflow: "hidden" }}
        className={`PathCard MOBILE-CARD lg:hidden flex flex-col w-full border border-gry h-full rounded-4xl `}
      >
        <div
          style={{ letterSpacing: 4 }}
          className="VerticalTitle duration-300 lg:w-22.5 flex items-center w-full gap-6 p-4 bg-gry text-wht text-2xl border-r "
        >
          <div className="course-icon shrink-0 w-12 h-12 bg-white text-blk rounded-full flex items-center justify-center">
            <Icon className="shrink-0" size={32} />
          </div>
          {title.toUpperCase().replace(" ", " ")}
        </div>

        <div
          style={{
            overflowY: "scroll",
          }}
          className="Path-info duration-500 shrink-0 min-h-100 max-w-137.5 p-6 md:p-10"
        >
          {/* <div className="path-title flex items-center gap-4 font-semibold text-2xl mb-2">
            <Icon className="shrink-0" size={28} />
            {title}
          </div> */}
          <div className="path-description text-gray leading-relaxed">
            {description}

          </div>

          <div className="AllChips w-full flex flex-wrap gap-2 py-2 mt-4 text-xs ">
            {chips.map((chip, index) => (
              <div
                key={"chip" + index}
                className="chip p-2 bg-gry/15 px-4 rounded-full "
              >
                {chip}
              </div>
            ))}
          </div>

          <p className=" py-4 pt-8 text-sm font-semibold">SPECIALTY TRACKS</p>
          <ul className="allTracks list-disc list-inside leading-relaxed text-sm">
            {tracks.map((track, index) => (
              <li key={"specialty" + index} className="list-disc py-1">
                {track}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default PathCard;
