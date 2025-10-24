const SkillCard = ({url,name,skillPercent}) => {
 return (
    <div className="w-[90%] h-[90%] border border-gray-300 self-center justify-self-center rounded flex flex-col items-center">
         <img src={`${url}`} className="w-full"/>
         <h1 className="font-bold">{name}</h1>
         <h2>{skillPercent}</h2>
    </div>
  )
}

export default SkillCard
