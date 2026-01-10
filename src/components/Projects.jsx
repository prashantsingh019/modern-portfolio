import ProjectCard from "./ProjectCard";
const testObj = {
    id:1,
    image_url:"projects/p01.jpg",
    title:"YouTube Full Stack Clone",
    description:"This is a YouTube Clone",
}

const Projects = (data) => {
  return <div className="w-[96%] m-auto flex flex-col items-center mb-4">
       <h1 className="text-[2.5rem] font-bold project-intro">Projects</h1>
       <div className="project-sect-body w-full">
       <ProjectCard data={testObj}/>
       <ProjectCard data={testObj}/>
       <ProjectCard data={testObj}/>
       <ProjectCard data={testObj}/>
       <ProjectCard data={testObj}/>
       </div>
       
  </div>
   
}

export default Projects;