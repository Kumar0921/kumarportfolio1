import React, {useState} from 'react'
import { motion } from 'framer-motion'


export default function Contact(){
const [status,setStatus] = useState('')
const submit = (e)=>{
e.preventDefault();
setStatus('Thanks — message sent (demo)')
setTimeout(()=>setStatus(''),3000)
}


return (
<section className="py-20" id="contact">
<div className="container">
<motion.h2 initial={{y:10,opacity:0}} whileInView={{y:0,opacity:1}} transition={{duration:0.45}} className="text-2xl font-bold gradient-text">Get in touch</motion.h2>
<p className="text-slate-400 mt-2">Want to collaborate? Send a message.</p>


<motion.form onSubmit={submit} initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.6}} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
<input required placeholder="Your name" className="panel rounded-xl p-3" />
<input required placeholder="Email" className="panel rounded-xl p-3" />
<textarea required placeholder="Message" className="panel rounded-xl p-3 md:col-span-2" rows={5} />
<button className="md:col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl panel">Send Message</button>
</motion.form>


{status && <div className="mt-4 text-sm text-green-400">{status}</div>}
</div>
</section>
)
}