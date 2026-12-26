import {useState} from "react";
import {Github,ExternalLink,ChevronDown} from "lucide-react";
import {projects,filters} from "../data/projects";
import {Section,Tags} from "../components/ui";
function Card({x}){const [open,set]=useState(false);
return(<article className="glass flex flex-col gap-4">{x.image&&<img src={x.image} alt={"Screenshot of "+x.title} loading="lazy" className="rounded-lg"/>}
<h3 className="text-xl">{x.title}</h3><p>{x.summary}</p><Tags items={x.tech}/>
{open&&<ul className="list-disc space-y-1 pl-5 text-sm">{x.points.map(t=><li key={t}>{t}</li>)}</ul>}
<div className="mt-auto flex flex-wrap items-center gap-3"><button className="btn" aria-expanded={open} onClick={()=>set(!open)}>{open?"Hide details":"Show details"}<ChevronDown size={16} className={open?"rotate-180":""}/></button>
{x.repo?<a className="btn" href={x.repo} target="_blank" rel="noreferrer"><Github size={16}/>View code</a>:<span className="text-sm">Code not yet published</span>}
{x.demo&&<a className="btn" href={x.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/>Live demo</a>}</div></article>);}
export default function Projects(){const [f,set]=useState(filters[0]);
return(<Section id="projects" title="Featured projects"><div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">{filters.map(n=><button key={n} aria-pressed={f===n} onClick={()=>set(n)} className={"btn "+(f===n?"btn-main":"")}>{n}</button>)}</div>
<div className="grid items-start gap-4 md:grid-cols-2">{projects.filter(x=>f===filters[0]||x.cats.includes(f)).map(x=><Card key={x.title} x={x}/>)}</div></Section>);}
