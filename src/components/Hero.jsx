import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareGithub,
  faSquareLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Hero = () => {
  return (
    <div className="w-[90%] m-auto p-10 flex flex-col items-center gap-5 hero-wrapper">
      <div className="welcome-btn text-[1.125rem] py-2 px-4 rounded-full border-4 border-red-300">
        🌟 Welcome to My Portfolio
      </div>
      <h1 className="text-[6rem] font-bold leading-none hero-text">
        <span className="text-red-300">Frontend Developer </span>
        <br /> & Passionate <span className="text-cyan-200">Coder.</span>
      </h1>
      <p className="text-2xl text-center para">
        I build stunning, high-performance web apps using <br /> the latest
        technologies.
      </p>
      <p className="text-2xl text-center para">
        Dedicated to building precise, high-quality web interfaces <br /> that
        delight users
      </p>
      <div className="flex items-center gap-4 p-4">
        <button className="text-lg py-2 px-4 rounded-full bg-teal-500 font-semibold btn-cta">
          Explore my portfolio
        </button>
        <button className="text-lg py-2 px-4 rounded-full font-semibold active:bg-green-300 transition duration-300 ease-in-out btn-cta">
          <a href="public\PrashantSingh_InternshalaResume.pdf">Download CV</a>
        </button>
      </div>
      <div className="text-5xl flex gap-5 px-5 py-2 rounded-full border-gray-100 border contact-btns">
        <button>
          <a href="https://github.com/prashantsingh019">
            {" "}
            <FontAwesomeIcon icon={faSquareGithub} />
          </a>
        </button>
        <button>
          <a href="https://www.linkedin.com/in/prashant-singh-b843b9210/">
            <FontAwesomeIcon icon={faSquareLinkedin} />
          </a>
        </button>
        <button>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=imprashant.developer@gmail.com&su=Job%20Inquiry&body=Hi,%20I%20would%20like%20to%20connect."
   target="_blank">
            <FontAwesomeIcon icon={faEnvelope} />
          </a>
        </button>
      </div>
    </div>
  );
};

export default Hero;
