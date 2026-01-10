const ProjectCard = ({data}) => {
const {image_url,title,description} = data;  
  return (
    <div className="max-w-full h-[208] rounded-2xl overflow-hidden border border-white p-2 proj-card">
        <div className="top">
              <img src={image_url} alt="project_image" className="rounded-2xl "/>
          </div>
          <div className="bottom">
               <h1 className="text-[1.3rem] font-bold project-title">{title}</h1>
               <h1 className="proj-desc">{description}</h1>
               <div className="flex gap-2 btns-sect">
               <button className="btn-proj">View code</button>
               <button className="btn-proj">Live Site</button>
               </div>
         </div>

   </div>
  )
}

export default ProjectCard;
