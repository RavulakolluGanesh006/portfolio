import "./Home.css"
import profilePic from "./assets/profile.png";



function Home() {
  return (
    <div className="container">
    <div className="card" >
      <img
        src={profilePic}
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

      <ul className="card-text">
        <li className="list-group-item">B.Tech in Electronics & Communication</li>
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

    </div>
  );
}

export default Home;
