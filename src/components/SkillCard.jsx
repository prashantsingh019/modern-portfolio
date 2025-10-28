const SkillCard = ({data}) => {
 const {url,name,skillLevel} = data;
 return ( 
    <div className="p-2 w-[90%] h-[90%] border border-gray-300 self-center justify-self-center rounded-xl flex flex-col items-center">
         <img src={`${url}`} className="w-[50px]"/>
         <h1 className="font-bold">{name}</h1>
         <h2>{skillLevel}</h2>
    </div>
  )
}

export default SkillCard
