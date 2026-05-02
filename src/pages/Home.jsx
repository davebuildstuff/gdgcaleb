import { useEffect, useState } from "react";
import "../App.css";
import underline from "../assets/images/underline.svg";
import { Link } from "react-router-dom";
import rightArr from "../assets/images/right-arr-blk.svg";
import { ArrowRight } from "lucide-react";
import connect from "../assets/images/connect.svg";
import fire from "../assets/images/fire.svg";
import learn from "../assets/images/learn.svg";
import support from "../assets/images/support.svg";
import Highlights from "../components/Highlights.jsx";

// IMPORT PARTNERING BRAND LOGOS
import caleb from "../assets/images/brands/caleb.jpeg";
import csean from "../assets/images/brands/csean.webp";
import datacamp from "../assets/images/brands/datacamp.webp";
import nacos from "../assets/images/brands/nacos.webp";
import Paths from "../components/Paths";

function Home() {
  const [heroText, setHeroText] = useState("Learn. Build. Grow. Together");

  const keyword = "Together";
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const introTimer = setTimeout(() => {
      setLoaded(1);
      clearTimeout(introTimer);
    }, 800);
  }, []);
  return (
    <>
      <div className="Hero px-4 py-20 md:min-h-[60vh] flex flex-col">
        <div className="hero-contents my-auto items-center flex flex-col text-center">
          <div
            style={{ letterSpacing: -2 }}
            className="heroTitle text-6xl md:text-7xl max-w-150 font- flex flex-wrap gap-2 justify-center"
          >
            {heroText.split(" ").map((word, index) => (
              <div
                key={word + index}
                style={{
                  transitionDelay: `${0.15 * index}s`,
                  opacity: loaded,
                  filter: loaded ? "blur(0)" : "blur(6px)",
                }}
                className={`animated-span relative duration-750 ${
                  loaded ? " translate-y-0" : " translate-y-8"
                }`}
              >
                <span className="relative z-2">{word}</span>

                {word === keyword ? (
                  <img
                    src={underline}
                    className={`underline absolute w-[80%] left-1/2 -translate-x-1/2 -bottom-2 delay-[1.2s] duration-500 ease-out  z-0 origin-left  ${
                      loaded
                        ? "opacity-100 scale-x-100 blur-none"
                        : "opacity-0 scale-x-0 blur-lg"
                    }`}
                  />
                ) : (
                  ""
                )}
              </div>
            ))}
          </div>

          <p className=" max-w-137.5 text-sm px-4 py-8 text-gry">
            Find your place in our supportive community of Caleb University
            students learning, building, and sharing knowledge in technology.
          </p>

          <Link to="/register">
            <div
              style={{ overflow: "hidden" }}
              className="hero-cta cursor-pointer relative hover:text-black text-sm text-white font-semibold flex mt-2 items-center gap-4 border border-white rounded-full p-2 pl-6"
            >
              <span className="relative z-2">Join the Community</span>
              <img
                src={rightArr}
                alt="&rarr;"
                className="relative z-2 rounded-full bg-white w-10 h-10 p-3"
              />

              <div className="overall w-10 h-10 bg-white rounded-full absolute  right-2 duration-400"></div>
            </div>
          </Link>
        </div>
      </div>

      <div className="AllFeatures z-3 mt-16 w-full grid md:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="featureCard border border-transparent hover:border hover:border-black hover:text-black p-6 flex flex-col text-center items-center w-full md:hover:bg-wht duration-500 h-100 bg-red ">
          <div className="feature-contents pt-16.75 my-auto flex items-center flex-col">
            <img
              style={{ overflow: "visible" }}
              src={connect}
              alt="connect"
              className="w-16 h-16 bg-wht p-4 rounded-full"
            />
            <p className="feat-title text-3xl h-8.75 mt-6 font-semibold">
              Connect
            </p>
            <div
              style={{ overflow: "hidden" }}
              className="info hidden md:block duration-500 text-sm py-4 leading-relaxed"
            >
              Connect with fellow students, mentors, and industry-minded peers,
              build meaningful relationships, and expand your network within and
              beyond your campus.
            </div>
            <div
              style={{ overflow: "hidden" }}
              className="mobileInfo md:hidden duration-500 text-sm py-4 leading-relaxed"
            >
              Learn in-demand technologies through hands-on sessions, workshops,
              and events designed to build practical skills you can actually
              apply.
            </div>
          </div>
        </div>
        <div className="featureCard border border-transparent hover:border hover:border-black hover:text-black p-6 flex flex-col text-center items-center w-full md:hover:bg-wht duration-500 h-100 bg-green ">
          <div className="feature-contents pt-16.75 my-auto flex items-center flex-col">
            <img
              style={{ overflow: "visible" }}
              src={learn}
              alt="fire"
              className="w-16 h-16 bg-wht p-4 rounded-full"
            />
            <p className="feat-title text-3xl h-8.75 mt-6 font-semibold">
              Learn
            </p>
            <div
              style={{ overflow: "hidden" }}
              className="info hidden md:block duration-500 text-sm py-4 leading-relaxed"
            >
              Learn in-demand technologies through hands-on sessions, workshops,
              and events designed to build practical skills you can actually
              apply.
            </div>
            <div
              style={{ overflow: "hidden" }}
              className="mobileInfo md:hidden duration-500 text-sm py-4 leading-relaxed"
            >
              Learn in-demand technologies through hands-on sessions, workshops,
              and events designed to build practical skills you can actually
              apply.
            </div>
          </div>
        </div>
        <div className="featureCard border border-transparent hover:border hover:border-black hover:text-black p-6 flex flex-col text-center items-center w-full md:hover:bg-wht duration-500 h-100 bg-blue  ">
          <div className="feature-contents pt-16.75 my-auto flex items-center flex-col">
            <img
              style={{ overflow: "visible" }}
              src={support}
              alt="learn"
              className="w-16 h-16 bg-wht p-4 rounded-full"
            />
            <p className="feat-title text-3xl h-8.75 mt-6 font-semibold">
              Support
            </p>
            <div
              style={{ overflow: "hidden" }}
              className="info hidden md:block duration-500 text-sm py-4 leading-relaxed"
            >
              Get support from a welcoming community that encourages questions,
              collaboration, and growth, no matter your current skill level.
            </div>
            <div
              style={{ overflow: "hidden" }}
              className="mobileInfo md:hidden duration-500 text-sm py-4 leading-relaxed"
            >
              Get support from a welcoming community that encourages questions,
              collaboration, and growth, no matter your current skill level.
            </div>
          </div>
        </div>
        <div className="featureCard border border-transparent hover:border hover:border-black hover:text-black p-6 flex flex-col text-center items-center w-full md:hover:bg-wht duration-500 h-100 bg-yellow ">
          <div className="feature-contents pt-16.75 my-auto flex items-center flex-col">
            <img
              style={{ overflow: "visible" }}
              src={fire}
              alt="support"
              className="w-16 h-16 bg-wht p-4 rounded-full"
            />
            <p className="feat-title text-3xl h-8.75 mt-6 font-semibold">
              Participate
            </p>
            <div
              style={{ overflow: "hidden" }}
              className="info hidden md:block duration-500 text-sm py-4 leading-relaxed"
            >
              Participate in events, hackathons, study jams, and projects that
              help you gain experience, confidence, and real-world exposure.
            </div>
            <div
              style={{ overflow: "hidden" }}
              className="mobileInfo md:hidden duration-500 text-sm py-4 leading-relaxed"
            >
              Participate in events, hackathons, study jams, and projects that
              help you gain experience, confidence, and real-world exposure.
            </div>
          </div>
        </div>
      </div>

      <div className="Partners w-full bg-wht px-4 py-16 md:px-8 lg:px-16 md:-mt-16 text-black  pt-50">
        <div
          style={{ letterSpacing: 4 }}
          className=" font-bold text-5xl md:text-6xl lg:text-7xl "
        >
          <p className="uppercase text-center text-sm text-gry  ">
            Our Partners
          </p>
        </div>
        <div className="AllPartners w-full flex flex-wrap py-8 items-center gap-4 justify-center">
          <img
            src={caleb}
            alt="caleb"
            className="rounded-full shrink-0 w-35 h-35 object-contain object-center "
          />
          <img
            src={csean}
            alt="csean"
            className="rounded-full shrink-0 w-35 h-35 object-contain object-center "
          />
          <img
            src={datacamp}
            alt="datacamp"
            className="rounded-full shrink-0 w-35 h-35 object-contain object-center "
          />
          <img
            src={nacos}
            alt="nacos"
            className="rounded-full shrink-0 w-35 h-35 object-contain object-center "
          />
        </div>{" "}
        <p className="text-center max-w-137.5 mx-auto text-gry mt-6 textsm leading-relaxed">
          GDG on Campus Caleb University, Imota - Ikorodu, Nigeria is an independent,
          student-led community built and run by members of our campus, focused
          on learning, building, and growing through technology together.{" "}
          <a
            className="text-blue hover:underline"
            href="https://developers.google.com/community"
          >
            Learn more about the GDG program
          </a>
          .
        </p>
      </div>
      <Paths />

      <Highlights />
    </>
  );
}

export default Home;
