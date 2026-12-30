// Adapted from Aceternity UI Glowing Stars by Manu Arora.
import {useEffect,useState,type ReactNode} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'motion/react'
export function GlowingStarsBackgroundCard({children,className=''}:{children?:ReactNode;className?:string}) {
const [mouseEnter,setMouseEnter]=useState(false)
return <div className={'glowing-card '+className} onMouseEnter={()=>setMouseEnter(true)} onMouseLeave={()=>setMouseEnter(false)}><Illustration mouseEnter={mouseEnter}/><div className="glowing-copy">{children}</div></div>
}
function Illustration({mouseEnter}:{mouseEnter:boolean}) {
const [glowingStars,setGlowingStars]=useState<number[]>([]);const reduced=useReducedMotion()
useEffect(()=>{if(reduced)return;const interval=setInterval(()=>setGlowingStars(Array.from({length:5},()=>Math.floor(Math.random()*108))),3000);return()=>clearInterval(interval)},[reduced])
return <div className="glowing-matrix" aria-hidden="true">{Array.from({length:108},(_,i)=>{const glowing=!reduced&&(mouseEnter||glowingStars.includes(i));const delay=mouseEnter?i*.01:i%10*.1;return <div key={i} className="glowing-cell"><motion.div className="glowing-dot" initial={false} animate={{scale:glowing?[1,1.2,2.5,2.2,1.5]:1,background:glowing?'#E3DAFF':'#666'}} transition={{duration:reduced?0:2,ease:'easeInOut',delay:reduced?0:delay}}/><AnimatePresence>{glowing&&<motion.div className="glowing-halo" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:2,delay}}/>}</AnimatePresence></div>})}</div>
}