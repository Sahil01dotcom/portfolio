import {User} from "lucide-react";
import {profile as p} from "../data/profile";
import {Resume,Socials} from "../components/ui";
export default function Hero(){return(<section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.6fr_1fr] md:py-24">
<div><p className="mb-4 flex items-center gap-2 text-sm text-cyan"><span className="h-2 w-2 rounded-full bg-emerald-400"/>{p.availability}</p>
<p className="text-lg">Hello, I’m</p><h1 className="text-5xl font-bold md:text-7xl">{p.name}</h1>
<p className="mt-3 font-display text-xl text-white">{p.title}</p><p className="mt-5 max-w-xl">{p.intro}</p>
<div className="mt-7 flex flex-wrap gap-3"><a href="#projects" className="btn btn-main">View projects</a><Resume/><Socials/></div></div>
<div className="mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-t-full border border-cyan/40 bg-panel">
{p.photo?<img src={p.photo} alt={"Portrait of "+p.name} className="h-full w-full object-cover"/>:<div className="grid h-full place-content-center justify-items-center gap-2"><User size={56}/><p>Your photo here</p></div>}</div>
<ol aria-label="How I work with data" className="flex flex-col gap-2 border-t border-cyan/30 pt-5 font-display text-white sm:flex-row sm:justify-between md:col-span-2">
{["Raw data","Clean with Python and SQL","Model and store","Dashboards and decisions"].map((s,i)=><li key={s}>{i+1}. {s}</li>)}</ol></section>);}
