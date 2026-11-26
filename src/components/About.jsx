import { FaGraduationCap } from 'react-icons/fa'

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title reveal">About Me</h2>

        <div className="row">
         
          <div className="col-md-6 mb-4 about-left reveal reveal-left">
            <p>
              I am Naveen Prasath, a MERN stack developer from Erode, Tamil Nadu. I started with
              HTML, CSS and JavaScript, and then moved to React.js to build real projects.
            </p>
            <p>
              I like making simple, clean and responsive websites. I have built 7 projects so far
              and I am now learning Node.js, Express and MongoDB to become a full stack developer.
            </p>
          </div>

         
          <div className="col-md-6 mb-4 reveal reveal-right">
            <div className="edu-card">
              <FaGraduationCap className="edu-icon" />
              <h4>B.Tech - AI &amp; Data Science</h4>
              <p className="college">Nandha Engineering College, Erode</p>
              <p>CGPA: 7.5</p>
              <p style={{ marginBottom: 0 }}>2026 Batch - Passed Out</p>
            </div>
          </div>
        </div>

        <div className="row text-center stats-row">
          <div className="col-4 reveal reveal-zoom">
            <h3 className="stat-number">7</h3>
            <p>Projects</p>
          </div>
          <div className="col-4 reveal reveal-zoom" style={{ animationDelay: '0.2s' }}>
            <h3 className="stat-number">7.5</h3>
            <p>CGPA</p>
          </div>
          <div className="col-4 reveal reveal-zoom" style={{ animationDelay: '0.4s' }}>
            <h3 className="stat-number">2026</h3>
            <p>Batch</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
