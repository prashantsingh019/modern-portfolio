import React from "react";

const AboutMe = () => {
  return (
    <div className="w-[96%] m-auto flex flex-col items-center ">
      <h1 className="text-[2.5rem] font-bold text-red-300 about-heading">About Me</h1>
      <div className="bg-red-300 h-[11px] w-48 rounded mb-2 below-about"></div>
      <h2 className="text-[1.5rem] intro">Let me Introduce Myself.</h2>
      <div className="profile flex justify-between items-center">
        <div className="left-profile w-[60%] p-4 text-[1.1rem] font-medium flex flex-col gap-2">
          
          <p>
            <span className="text-[1.5rem] qualification"> BCA Student | Passionate Coder | From the Sports City of India </span>🏏
          </p> 
          <p className="about-content">
            Hey there! I’m a BCA student with a strong passion for coding,
            problem-solving, and building digital experiences that make an
            impact. Coming from the Sports City of India, I blend the discipline
            of an athlete with the creativity of a developer. Always exploring
            new technologies, learning something every day, and chasing the goal
            of becoming a full-stack developer who builds smart and scalable
            solutions.
          </p>
          <p>🚀 &lt;/&gt; Code . Create. Conquer.</p>
        </div>
        <div className="right-profile h-full w-[40%] flex justify-between items-center">
          <div className="img-wrapper w-[50%] border-2 border-gray-400 m-auto rounded-2xl overflow-hidden">
            <img src="/myPhoto.png" className="w-full h-full"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
