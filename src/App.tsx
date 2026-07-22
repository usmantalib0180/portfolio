import "./App.css";
import heroImg from "./assets/Usman.png";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
} from "react-icons/fa";

function App() {
  return (
    <>
      {/* Navbar */}
      <header>
        <nav className="navbar">
          <h2 className="logo">Usman</h2>

          <ul className="nav-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#education">Education</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}

      <section id="home" className="hero">
        <div className="hero-text">
          <h1>Hello, I'm</h1>

          <h2>Usman Talib</h2>

          <h3>Frontend Developer | React.js | Next.js</h3>

          <h4>Contact Me</h4>

          <div className="contact-buttons">
            <a
              href="mailto:usmantalib0180@gmail.com"
              className="contact-btn"
              title="Send Email"
            >
              <FaEnvelope />
              <span>Email</span>
            </a>

            <a href="tel:+923109394131" className="contact-btn" title="Call Me">
              <FaPhone />
              <span>Call</span>
            </a>

            <a
              href="https://maps.app.goo.gl/RkAcMHVopiuAUQ6G7"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn"
              title="View Location"
            >
              <FaMapMarkerAlt />
              <span>Location</span>
            </a>

            <a
              href="https://www.linkedin.com/in/sheikh-usman-pk"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn"
              title="LinkedIn Profile"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImg} alt="Profile" />
        </div>
      </section>

      {/* About */}

      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          Motivated frontend developer with practical knowledge of building
          responsive and user-friendly web applications using HTML, CSS,
          JavaScript and React.js. Currently learning Next.js with a solid
          foundation in programming fundamentals, OOP and problem-solving. I'm a
          Computer Science student currently in my 7th semester at IQRA
          University, Islamabad, with a strong interest in Database Systems and
          Web Development. I'm gaining hands-on experience through academic
          projects and my Final Year Project — a web-based dengue detection
          system. I'm continuously learning modern technologies and committed to
          writing clean, maintainable and scalable code while working
          effectively in team environments. I'm currently seeking an internship
          opportunity to sharpen my practical skills in software development and
          database management.
        </p>
      </section>

      {/* Education */}

      <section id="education" className="section">
        <h2>Education</h2>

        <div className="education">
          <div className="education-card">
            <h3>BS Computer Science</h3>
            <p>IQRA University – Chak Shahzad Campus, Islamabad</p>
            <p>2023 – Present | CGPA: 3.55 / 4.00 | 7th Semester</p>
          </div>

          <div className="education-card">
            <h3>Intermediate – Pre-Engineering</h3>
            <p>F.G Liaqat Ali Degree College For Boys, Rawalpindi Cantt.</p>
            <p>2020 – 2022</p>
          </div>

          <div className="education-card">
            <h3>Matriculation – Computer Science</h3>
            <p>Read Foundation Boys High School, Rawalakot, Poonch</p>
            <p>2019 – 2020</p>
          </div>
        </div>
      </section>

      {/* Skills */}

      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Programming Languages</h3>

            <p>
              <strong>Languages:</strong> C++, Python, JavaScript, SQL
            </p>
            <p>
              <strong>Experience:</strong> Academic projects, problem solving
              and application development.
            </p>
          </div>

          <div className="skill-card">
            <h3>Web Technologies</h3>

            <p>
              <strong>Frontend:</strong> HTML5, CSS3, React.js, Next.js
            </p>
            <p>
              <strong>Focus:</strong> Responsive UI development and modern web
              applications.
            </p>
          </div>

          <div className="skill-card">
            <h3>Tools & Technologies</h3>

            <p>
              <strong>Tools:</strong> Git, GitHub, VS Code
            </p>
            <p>
              <strong>Database:</strong> PostgreSQL
            </p>
            <p>
              <strong>Networking:</strong> Cisco Packet Tracer
            </p>
          </div>
        </div>
      </section>


      {/* Projects */}

<section id="projects" className="section">
  <h2>Projects</h2>

  <div className="projects">

    {/* Project 1 */}
    <div className="project-card">
      <h3>Final Year Project — Dengue Detection System</h3>

      <p>
        Frontend developer on the team, working on the server-side
        architecture, RESTful API endpoints, authentication flows and
        database integration.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>React.js • Next.js • JavaScript • FastAPI • PostgreSQL • Git</p>
      </div>
    </div>

    {/* Project 2 */}
    <div className="project-card">
      <h3>MediConnect – Medical Appointment Booking App</h3>

      <p>
        A mobile application to help users find doctors, view medical
        services and book appointments online, improving patient-doctor
        communication.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>Flutter • Dart • Firebase • REST API</p>
      </div>
    </div>

    {/* Project 3 */}
    <div className="project-card">
      <h3>Mini C++ Compiler</h3>

      <p>
        A simplified compiler built in Python for a subset of C++,
        performing lexical, syntax and semantic analysis and generating
        three-address code.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>Python • Compiler Design • Lexical Analysis • Syntax Analysis • Semantic Analysis</p>
      </div>
    </div>

    {/* Project 4 */}
    <div className="project-card">
      <h3>Ticket Booking System (C++)</h3>

      <p>
        A stadium ticket management system using OOP and data structures
        for reservations, updates and ticket tracking.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>C++ • OOP • Arrays • Queues</p>
      </div>
    </div>

    {/* Project 5 */}
    <div className="project-card">
      <h3>Billing Management System (C++)</h3>

      <p>
        Console-based billing software using C++ file handling with
        persistent storage.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>C++ • OOP • File Handling</p>
      </div>
    </div>

    {/* Project 6 */}
    <div className="project-card">
      <h3>Construction Material Calculator (C++)</h3>

      <p>
        Calculates construction materials such as bricks and cement using
        reusable OOP classes.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>C++ • OOP • Algorithms</p>
      </div>
    </div>

    {/* Project 7 */}
    <div className="project-card">
      <h3>DCCN Network Simulation</h3>

      <p>
        Simulated a complete enterprise network using Cisco Packet Tracer
        with multiple routing protocols and network services.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>Cisco Packet Tracer • RIP • OSPF • EIGRP • DHCP • ACL • NAT</p>
      </div>
    </div>

    {/* Project 8 */}
    <div className="project-card">
      <h3>Line Following Robot Car with Stop Detection</h3>

      <p>
        Arduino-based robot using IR sensors to follow a line and stop
        automatically at checkpoints.
      </p>

      <div className="stack-card">
        <h4>Tech Stack</h4>
        <p>Arduino • C++ • IR Sensors • Embedded Systems</p>
      </div>
    </div>

  </div>
</section>

      {/* Footer */}

      <footer>
        <p>© 2026 Usman Talib. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
