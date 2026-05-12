import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/Home"
import World from "../pages/world/World";
import Skills from "../pages/skills/Skills";
import Experience from "../pages/experience/Experience";
import Projects from "../pages/projects/Projects";
import Contact from "../pages/contact/Contact";
import Resume from  "../pages/resume/Resume";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/world" element={<World />} />
      <Route path="/skills" element={<Skills/>}/>
      <Route path="/experience" element={<Experience/>}/>
      <Route path="/projects" element={<Projects/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/resume" element={<Resume/>}/>
    </Routes>
  );
}
