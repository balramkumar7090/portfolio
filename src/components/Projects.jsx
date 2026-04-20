import React from 'react'
import { motion } from 'framer-motion'
import projectImg1 from "../assets/project3.avif";
import projectImg2 from "../assets/project4.avif";
import blog from "../assets/blog.avif"
import grocery  from  "../assets/grocery.jpg"
import ProjectCard from './ProjectCard';
import { FaArrowRight } from 'react-icons/fa';

const Projects = () => {

    const projects = [
      {
        title: "fitness-tracker",
        description: "Fitness Tracker ek web application hai jo users ko apni daily fitness activities track karne me madad karta hai.Isme user exercise details, workout time, calories burn aur progress dekh sakta hai.App user ko healthy lifestyle maintain karne ke liye motivate karta hai.",
        image: projectImg1,
        tech: ["Html","css","javascript","React"],
        demo: "#",
        code: "#",
      },
      {
        title: "chatapp",
        description: "Chat App ek real-time messaging application hai jisme users instant message send aur receive kar sakte hain.Isme user authentication, one-to-one chat, aur real-time communication ka feature hota hai.App fast, simple aur easy to use hai.",
        image: projectImg2,
        tech: ["React","Node.js","MongoDb","tailwindcss","Expressjs"],
        demo: "https://vercel.com/balram-kumars-projects/frontend-chat-app",
        code: "https://vercel.com/balram-kumars-projects/frontend-chat-app",
      },
      {
        title:"Grocery-app",
        description:"The Grocery App is a full-stack web application designed to simplify online grocery shopping. It allows users to browse products, add items to their cart, manage orders, and complete purchases easily. The app includes features for user authentication, product management, and order tracking. It also provides an admin/seller dashboard to manage inventory, update product details, and monitor sales. Built with modern web technologies, the application ensures a smooth, fast, and user-friendly shopping experience.",
        image:grocery,
        tech: ["React","Node.js","MongoDb","tailwindcss","Expressjs"],
        demo: "https://grocery-app-frontend-zeta.vercel.app/",
        code: "https://grocery-app-frontend-zeta.vercel.app/",
      },
      {
       title: "Blog-App",
       description: "The Blog App is a full-stack MERN application where users can create, read, update, and delete blog posts. It supports user authentication, image upload, and personalized dashboards. Users can register, login, and manage their blogs easily. The app also includes secure backend APIs, file handling, and a responsive UI for a smooth blogging experience.",
       image: blog,
       tech: ["React", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
       demo: "https://frontend-blog-app-self.vercel.app",
       code: "https://frontend-blog-app-self.vercel.app"
}
    ]
  return (
   <motion.div
   initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration: 1, ease:'easeOut'}} 
    viewport={{once:false, amount:0.2}}
    id='projects'
    className='py-20 bg-dark-200'
   >
    <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>
            My
            <span className='text-purple'>Projects</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>A selection of my recent work</p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
            {
                projects.map((project,index)=>(
                    <ProjectCard key={index} {...project}/>
                ))
            }

        </div>
        <div className='text-center mt-12'>
            <a href="#" className='inline-flex items-center px-6 py--3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'>
                <span>View More Projects</span>
                <FaArrowRight className='ml-2'/>
            </a>

        </div>

    </div>

   </motion.div>
  )
}

export default Projects