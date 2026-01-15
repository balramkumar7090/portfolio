import React from 'react'
import {motion} from 'framer-motion'
import {
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaGitAlt
} from "react-icons/fa";
import {SiMongodb,
  SiExpress,
  SiJavascript,
  SiTailwindcss} from "react-icons/si"


const Skills = () => {

  const Skills = [
  {
    title: "MongoDB",
    icon: SiMongodb,
    description: "Database jisme data JSON format me store hota hai"
  },
  {
    title: "Express.js",
    icon: SiExpress,
    description: "Node.js ke upar bana framework jo backend APIs banane me help karta hai"
  },
  {
    title: "React.js",
    icon: FaReact,
    description: "Frontend library jisse fast aur interactive UI banti hai"
  },
  {
    title: "Node.js",
    icon: FaNodeJs,
    description: "JavaScript runtime jo server-side code run karta hai"
  },
  {
    title: "JavaScript",
    icon: SiJavascript,
    description: "Web pages ko dynamic aur interactive banane ki language"
  },
  {
    title: "HTML5",
    icon: FaHtml5,
    description: "Web page ka structure banane ke liye use hota hai"
  },
  {
    title: "CSS3",
    icon: FaCss3Alt,
    description: "Web page ko design aur style dene ke liye use hota hai"
  },
  {
    title: "Tailwind CSS",
    icon: SiTailwindcss,
    description: "Utility-based CSS framework jo fast styling me madad karta hai"
  },
  {
    title: "Git & GitHub",
    icon: FaGitAlt,
    description: "Code ko manage aur share karne ke tools"
  },
];


  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration: 1, ease:'easeOut'}} 
    viewport={{once:false, amount:0.2}}
    id='skills' 
    className='py-20 bg-dark-100'
    >
      <div className='container max-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>
          My 
          <span className='text-purple'>Skills</span>

        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Technologies I work with to bring ideas to life</p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-col-3 gap-8 max-w-5xl mx-auto'> 
          {
            Skills.map((skill,index)=>(
              <div key={index} className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor-pointer'>
                <div className='flex items-center mb-4'>
                  <skill.icon className='w-12 h-12 text-purple mr-6'/>
                  <h3 className='text-xl font-semibold'>{skill.title}</h3>
                </div>
                <p className='text-gray-400 mb-4'>{skill.description}</p>
               
              </div>
            ))
          }

        </div>

      </div>

    </motion.div>
  )
}

export default Skills