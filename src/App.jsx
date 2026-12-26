import {MotionConfig} from "framer-motion";
import Navbar from "./components/Navbar";
import {Socials} from "./components/ui";
import Hero from "./sections/Hero";
import {About,Experience,Skills,Education} from "./sections/Profile";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import {profile as p} from "./data/profile";
export default function App(){return(<MotionConfig reducedMotion="user"><Navbar/><main><Hero/><About/><Experience/><Skills/><Projects/><Education/><Contact/></main>
<footer className="border-t border-white/10"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8"><p>© {new Date().getFullYear()} {p.name}. Turning raw data into useful answers.</p><Socials/><a href="#home" className="btn">Back to top</a></div></footer></MotionConfig>);}
