import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
return (
<section className="py-20" id="about">
<div className="max-w-4xl mx-auto">

<motion.div 
initial={{x:-30,opacity:0}} 
whileInView={{x:0,opacity:1}} 
transition={{duration:0.5}}
>

<h2 className="text-3xl font-bold mb-6">About Me</h2>

<p className="text-slate-400 leading-relaxed">
I am Venkata Naga Kumar Jallipalli, a Computer Science Engineering student at 
VIT-AP University with strong interest in software development and full stack 
applications. I enjoy building innovative solutions to real-world problems and 
continuously improving my technical skills through projects and certifications.
</p>

<ul className="mt-8 space-y-3 text-slate-300">
<li>• Building responsive and interactive web applications</li>
<li>• Working with cloud technologies like Azure and AWS</li>
<li>• Strong teamwork and collaboration skills in project development</li>
</ul>

{/* Social Links */}
<div className="mt-8 flex flex-wrap gap-4">

<a 
href="https://github.com/Kumar0921 " 
 target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
>
     <img
    src="/GITHUB.png"
    alt="LinkedIn"
    className="w-5 h-5 md:w-6 md:h-6 object-contain"
  />
GitHub
</a>

<a 
  href="https://www.linkedin.com/in/kumar-jallipalli0921/" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
>
  <img
    src="/LINKEDIN.png"
    alt="LinkedIn"
    className="w-5 h-5 md:w-6 md:h-6 object-contain"
  />
  
  LinkedIn
</a>

<a 
href="https://leetcode.com/u/Kumarjallipalli/" 
 target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
>
     <img
    src="/LEETCODE.webp"
    alt="LinkedIn"
    className="w-5 h-5 md:w-6 md:h-6 object-contain"
  />
LeetCode
</a>

<a 
href="https://www.credly.com/users/venkata-naga-kumar-jallipalli" 
target="_blank" 
rel="noopener noreferrer"
className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
>
🏆 Credly
</a>

</div>

</motion.div>

</div>
</section>
)
}