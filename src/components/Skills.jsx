import { FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaReact, FaGitAlt, FaGithub, FaMobileAlt } from 'react-icons/fa'
import { SiJquery } from 'react-icons/si'

function Skills() {

  const skillList = [
    { name: 'HTML', icon: <FaHtml5 /> },
    { name: 'CSS', icon: <FaCss3Alt /> },
    { name: 'Bootstrap', icon: <FaBootstrap /> },
    { name: 'JavaScript', icon: <FaJs /> },
    { name: 'React.js', icon: <FaReact /> },
    { name: 'jQuery', icon: <SiJquery /> },
    { name: 'Git', icon: <FaGitAlt /> },
    { name: 'GitHub', icon: <FaGithub /> },
    { name: 'Responsive Design', icon: <FaMobileAlt /> },
  ]

  return (
    <section id="skills" className="section section-light">
      <div className="container">
        <h2 className="section-title reveal">My Skills</h2>

        <div className="row">
          {skillList.map((skill, index) => (
            <div
              className="col-6 col-md-4 mb-4 reveal reveal-zoom"
              key={skill.name}
              style={{ animationDelay: (index % 3) * 0.15 + 's' }}
            >
              <div className="skill-card">
                <div className="skill-icon">{skill.icon}</div>
                <h5>{skill.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills