import "./Skills.css"
export default function Skills() {
  const skills = [
    "Java",
    "Javacript",
    "HTML",
    "CSS",
    "React.js",
    "Node.js",
    "MongoDB",
    "MySQL",
  ];

  return (
    <div id="skills" className="py-5">
      <h2 className="text-black mb-3 ">Technical Skills:</h2>
      <div className="d-flex flex-column gap-4">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="badge bg-black fs-6 px-3 py-2"
            style={{ fontSize:"xx-large"}}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
