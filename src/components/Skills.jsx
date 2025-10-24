import SkillCard from "./SkillCard"

function Skills() {
  return (
    <div className='w-[96%] h-screen m-auto flex flex-col items-center '>
         <h1>Skills & Tech Stack</h1>
         <div className="skills-gallery w-full">
              <SkillCard url={"\html.png"} name={"HTML"} skillPercent={"80%"}/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
              <SkillCard/>
         </div>
    </div>
  )
}

export default Skills
