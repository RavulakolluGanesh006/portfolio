import "./Projects.css"
export default function Projects() {
  return (
    <section id="projects" className="py-10">
      <h2 className="text-2xl font-bold text-blue-600 mb-4" style={{fontSize:"larger"}}>Projects</h2>
      <ul className="list-disc ml-6" >
        <li><b>Salt-and-Pepper Noise Removal:</b> Image denoising using Deep CNNs.</li>
        <li><b>TimeTable Generation System:</b> Built with Java Servlets.</li>
        <li><b>Swiggy Clone:</b> Food ordering system using MERN stack.</li>
      </ul>
    </section>
  );
}
