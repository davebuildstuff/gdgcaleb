import { BrainCog, Code, PenTool, ShieldHalf } from "lucide-react";
import React from "react";
import PathCard from "./PathCard";

const Paths = () => {
  const paths = [
    {
      title: "Software Development",
      Icon: Code,
      description:
        "Learn to build modern, responsive websites and web applications using HTML, CSS, JavaScript, and popular frameworks like React and Vue.js.",
      chips: ["HTML", "CSS", "JavaScript", "React", "Vue.js"],
      tracks: [
        "Frontend Development",
        "Backend Development",
        "Full-Stack Development",
        "UI/UX Design",
        "DevOps",
      ],
    },
    {
      title: "Data Science",
      Icon: BrainCog,
      description:
        "Dive into data analysis, machine learning, and AI with tools like Python, R, and TensorFlow.",
      chips: ["Python", "R", "Pandas", "TensorFlow", "Machine Learning"],
      tracks: [
        "Data Analysis",
        "Machine Learning",
        "AI Ethics",
        "Big Data",
        "Visualization",
      ],
    },
    {
      title: "Design",
      Icon: PenTool,
      description:
        "Master design principles and tools to create stunning visuals and user experiences.",
      chips: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Prototyping"],
      tracks: [
        "UI Design",
        "UX Research",
        "Graphic Design",
        "Motion Graphics",
        "Branding",
      ],
    },
    {
      title: "Cybersecurity",
      Icon: ShieldHalf,
      description:
        "Learn to protect systems and data from threats with ethical hacking and security best practices.",
      chips: [
        "Networking",
        "Encryption",
        "Penetration Testing",
        "Firewalls",
        "Compliance",
      ],
      tracks: [
        "Ethical Hacking",
        "Network Security",
        "Incident Response",
        "Cryptography",
        "Risk Management",
      ],
    },
  ];

  const [currentSection, setCurrentSection] = React.useState(0);

  return (
    <div className="w-full bg-wht px-4 py-16 md:px-8 lg:px-16 ----mt-16 text-black  ">
      <div
        style={{ letterSpacing: -3 }}
        className=" font-bold max-w-2xl text-5xl md:text-6xl lg:text-7xl "
      >
        Find the <span className="und-- relative">
          <span className="relative">Tech Path</span>
        </span>
        {" "} for you

      </div>

      <div className="AllPaths max-ws250 w-full py-16 flex flex-col lg:flex-row gap-2 gap-y-6">
        {paths.map((path, index) => (
          <div
            onMouseEnter={() => {
              setCurrentSection(index);
            }}
            key={"path" + index}
            className={`PathCard-PAD duration-500 lg:max-h-137.5 ease-out ${
              currentSection !== index ? " lg:w-22.5 " : " lg:w-full "
            } `}
          >
            <PathCard
              title={path.title}
              index={index}
              Icon={path.Icon}
              description={path.description}
              chips={path.chips}
              tracks={path.tracks}
              section={currentSection}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Paths;
