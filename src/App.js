
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Home from "./components/Home";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  return (
    <div className="bg-gray-100 text-gray-800">
    
      <Navbar setActiveSection={setActiveSection} />
      
      <main className="max-w-4xl mx-auto px-4 py-10">
        {activeSection === "home" && <Home />}
        {activeSection === "about" && <About />}
        {activeSection === "education" && <Education />}
        {activeSection === "experience" && <Experience />}
        {activeSection === "projects" && <Projects />}
        {activeSection === "skills" && <Skills />}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;




