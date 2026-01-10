import SkillCard from "./SkillCard"
const skills = [
  {
    _id  : 1,
    name : "HTML",
    skillLevel : "Advanced",
    url  : "frontend/html.png"
  },
  {
    _id  : 2,
    name : "CSS",
    skillLevel : "Advanced",
    url  : "frontend/css.png"
  },
  {
    _id  : 3,
    name : "Advanced",
    skillLevel : "Intermediate",
    url  : "frontend/js.png"
  },
  {
    _id  : 4,
    name : "Git",
    skillLevel : "Advanced",
    url  : "version control/git.png"
  },
  {
    _id  : 5,
    name : "GitHub",
    skillLevel : "Advanced",
    url  : "version control/github.png"
  },
  {
    _id  : 6,
    name : "React",
    skillLevel : "Intermediate",
    url  : "frontend/react.png"
  },
  {
    _id  : 7,
    name : "Redux",
    skillLevel : "Intermediate",
    url  : "frontend/redux.png"
  },
  {
    _id  : 8,
    name : "Tailwind CSS",
    skillLevel : "Intermediate",
    url  : "frontend/tailwind.png"
  },
  {
    _id  : 9,
    name : "Node Js",
    skillLevel : "Intermediate",
    url  : "backend/nodejs.png"
  },
  {
    _id  : 10,
    name : "JWT",
    skillLevel : "Beginner",
    url  : "authentication/jwt.png"
  },
 
]
function Skills() {
  return (
    <div className='w-[96%] m-auto flex flex-col items-center'>
         <h1 className="text-[2.5rem] font-bold skill-intro" >Skills & Tech Stack</h1>
         <div className="skills-gallery w-full">
              {
                skills.map((skill) => {
                  return <SkillCard data={skill} key={skill._id}/>
                })
              }
              
              
              
         </div>
    </div>
  )
}

export default Skills
