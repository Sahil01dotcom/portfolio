import {GraduationCap} from "lucide-react";
import {profile as p,experience,education as e,roles} from "../data/profile";
import {skills} from "../data/skills";
import {Section,Tags} from "../components/ui";
export const About=()=>(<Section id="about" title="About me"><div className="grid gap-6 md:grid-cols-2">{p.about.map(t=><p key={t}>{t}</p>)}</div></Section>);
export const Experience=()=>(<Section id="experience" title="Experience">{experience.map(x=><article key={x.company} className="glass"><h3 className="text-xl">{x.role}, {x.company}</h3><p className="text-sm text-cyan">{x.period}</p><ul className="mt-3 list-disc space-y-1 pl-5">{x.points.map(t=><li key={t}>{t}</li>)}</ul></article>)}</Section>);
export const Skills=()=>(<Section id="skills" title="Technical skills"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skills.map(([Icon,name,list])=><article key={name} className="glass"><Icon className="mb-3 text-cyan"/><h3 className="mb-3">{name}</h3><Tags items={list}/></article>)}</div></Section>);
export const Education=()=>(<><Section id="education" title="Education"><article className="glass"><GraduationCap className="mb-3 text-cyan"/><h3 className="text-xl">{e.degree}</h3><p>{e.university}, {e.year}</p>
{e.college&&<p>{e.college}</p>}{e.cgpa&&<p>CGPA: {e.cgpa}</p>}
{[["Certifications",e.certifications],["Activities",e.achievements]].map(([h,l])=>l.length>0&&<div key={h}><h3 className="mt-5">{h}</h3><ul className="list-disc pl-5">{l.map(t=><li key={t}>{t}</li>)}</ul></div>)}</article></Section>
<Section id="interests" title="Roles I’m looking for"><Tags items={roles}/></Section></>);
