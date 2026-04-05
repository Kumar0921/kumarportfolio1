import React from 'react'
import { motion } from 'framer-motion'

export default function Footer(){
const year = new Date().getFullYear()

return (
<motion.footer 
initial={{y:20,opacity:0}} 
animate={{y:0,opacity:1}} 
transition={{duration:0.6}} 
className="py-8 border-t border-slate-800"
>
<div className="container flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">

<div>© 2026 Venkata Naga Kumar Jallipalli. All rights reserved.</div>



</div>
</motion.footer>
)
}