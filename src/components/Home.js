function Home() {
  return (
    <div className="card" style={{ width: "18rem", margin: "20px auto" }}>
      <img
        src="https://ibb.co/Txt1FBTR"
        className="card-img-top"
        alt="Profile"
      />
      <div className="card-body">
        <h5 className="card-title">Ravulakollu Ganesh</h5>
        <p className="mt-2 text-lg">
          Full Stack Developer | React.js | Node.js | MERN
        </p>
        <p className="card-text">
          Passionate about building scalable web apps and learning new
          technologies in full-stack development.
        </p>
      </div>

      <ul className="list-group list-group-flush">
        <li className="list-group-item">B.Tech in Electronics & Communication</li>
        
        <li className="list-group-item">MERN Stack Developer</li>
      </ul>

      <div className="card-body">
        <a
          href="mailto:ravulakolluganesh06@gmail.com"
          className="card-link"
        >
          Email
        </a>{" "}
        |{" "}
        <a
          href="https://github.com/RavulakolluGanesh006"
          target="_blank"
          rel="noreferrer"
          className="card-link"
        >
          GitHub
        </a>{" "}
        |{" "}
        <a
          href="https://www.linkedin.com/in/ravulakollu-ganesh-714013282"
          target="_blank"
          rel="noreferrer"
          className="card-link"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

export default Home;
