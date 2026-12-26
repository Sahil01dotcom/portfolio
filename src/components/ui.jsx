import {motion} from "framer-motion";
import {Github,Linkedin,Download} from "lucide-react";
import {profile as p} from "../data/profile";
export const Section=({id,title,children})=>(<motion.section id={id} aria-labelledby={id+"-h"} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16"
 initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.05}}><h2 id={id+"-h"} className="mb-8 text-3xl">{title}</h2>{children}</motion.section>);
export const Resume=({main})=>(<a className={"btn "+(main?"btn-main":"")} href={p.resume} download="Sahil_Fulsundar_Resume.pdf"><Download size={16}/>Download resume</a>);
export const Socials=()=>(<div className="flex gap-2">{[[Github,p.github,"GitHub"],[Linkedin,p.linkedin,"LinkedIn"]].map(([I,h,l])=>(<a key={l} className="btn" href={h} target="_blank" rel="noreferrer" aria-label={l}><I size={18}/></a>))}</div>);
export const Tags=({items})=>(<ul className="flex flex-wrap gap-2">{items.map(t=><li key={t} className="tag">{t}</li>)}</ul>);
