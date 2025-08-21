export default function Navbar({ setActiveSection }) {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark sticky-top" style={{height:"150px"}}>
      <div className="container-fluid">
    <a
  className="navbar-brand fw-bold d-flex align-items-center"
  href="#home"
  onClick={() => setActiveSection("home")}
  style={{ fontSize: "2rem" }}
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="60"
    height="60"
    fill="currentColor"
    className="bi bi-person-circle me-2"
    viewBox="0 0 16 16"
  >
    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
    <path
      fillRule="evenodd"
      d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 
      11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 
      5.468 2.37A7 7 0 0 0 8 1"
    />
  </svg>
  {/* <span>Profile</span> */}
</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav" style={{fontSize:"2rem",marginLeft:"20px",marginRight:"70px"}}>
          <ul className="navbar-nav ms-auto" >
            <li className="nav-item">
              <button className="nav-link btn btn-link text-white"  style={{fontSize:"2rem",marginLeft:"20px",marginRight:"40px"}} onClick={() => setActiveSection("experience")}>
                Experience
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link text-white" style={{fontSize:"2rem",marginLeft:"20px",marginRight:"40px"}}onClick={() => setActiveSection("projects")}>
                Projects
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link text-white" style={{fontSize:"2rem", marginLeft:"20px",marginRight:"60px"}} onClick={() => setActiveSection("education")}>
                Education
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link text-white"style={{fontSize:"2rem",marginLeft:"20px",marginRight:"40px"}} onClick={() => setActiveSection("skills")}>
                Skills
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
