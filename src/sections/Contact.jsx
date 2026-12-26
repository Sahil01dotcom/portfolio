import {useState} from "react";
import {Copy,Mail,MapPin} from "lucide-react";
import {profile as p} from "../data/profile";
import {Section,Resume,Socials} from "../components/ui";
export default function Contact(){const [msg,set]=useState("");
const copy=async()=>{try{await navigator.clipboard.writeText(p.email);set("Email copied")}catch{set("Copy failed. Select the address above.")}};
const send=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));
window.location.href=`mailto:${p.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\nFrom: ${d.name} (${d.email})`)}`;};
return(<Section id="contact" title="Contact me"><div className="grid gap-8 md:grid-cols-2"><div className="space-y-4">
<p className="flex gap-2 break-all"><Mail className="shrink-0 text-cyan"/><a href={"mailto:"+p.email}>{p.email}</a></p><p className="flex gap-2"><MapPin className="text-cyan"/>{p.location}</p>
<div className="flex flex-wrap gap-3"><button className="btn" onClick={copy}><Copy size={16}/>Copy email</button><Resume main/><Socials/></div><p role="status" className="text-cyan">{msg}</p></div>
<form onSubmit={send} className="glass space-y-3">{["name","email","subject"].map(n=><label key={n} className="block text-sm capitalize">{n}<input className="field" name={n} type={n==="email"?"email":"text"} required/></label>)}
<label className="block text-sm">Message<textarea className="field" name="message" rows="4" required/></label><button className="btn btn-main">Open email draft</button><p className="text-xs">This opens your email app; press send there.</p></form></div></Section>);}
