// React Components

function Header() {
  return (
    <header className="header">
      <h1>Himapriya</h1>
      <p>React Developer | Frontend Enthusiast</p>
    </header>
  );
}

function About() {
  return (
    <section className="section">
      <h2>About Me</h2>
      <p>
        I am a passionate React developer interested in building
        interactive and user-friendly web applications.
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section className="section">
      <h2>Skills</h2>
      <ul className="skills">
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React JS</li>
        <li>Git & GitHub</li>
      </ul>
    </section>
  );
}

function Projects() {
  return (
    <section className="section">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Expense Tracker</h3>
        <p>React app to manage daily expenses.</p>
      </div>

      <div className="project-card">
        <h3>Portfolio Website</h3>
        <p>Personal portfolio built using React.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section">
      <h2>Contact</h2>
      <p>Email: himapriya@email.com</p>
      <p>GitHub: github.com/himapriya</p>
    </section>
  );
}

function App() {
  return (
    <div className="container">
      <Header />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

// Render React App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
