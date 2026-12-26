import {useState} from "react";
import {Menu,X} from "lucide-react";
import {profile as p} from "../data/profile";
import {Resume} from "./ui";
export default function Navbar(){const [open,set]=useState(false);
return(<header className="sticky top-0 z-20 border-b border-white/10 bg-navy/90 backdrop-blur"><nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
<a href="#home" className="font-display text-2xl font-bold text-cyan" aria-label={p.name+", home"}>{p.initials}</a>
<button className="btn lg:hidden" onClick={()=>set(!open)} aria-expanded={open} aria-controls="menu" aria-label="Toggle menu">{open?<X size={18}/>:<Menu size={18}/>}</button>
<div id="menu" className={(open?"flex":"hidden")+" w-full flex-col gap-3 pt-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:pt-0"}>
{["Home","About","Experience","Skills","Projects","Education","Contact"].map(l=><a key={l} href={"#"+l.toLowerCase()} onClick={()=>set(false)} className="text-sm hover:text-cyan">{l}</a>)}
<Resume/></div></nav></header>);}
