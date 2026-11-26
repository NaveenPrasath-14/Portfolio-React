import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

function Projects() {
  const myGithub = 'https://github.com/NaveenPrasath-14'

  const myProjects = [
    {
      title: "Buck's Sauce",
      type: 'Multipage',
      description: 'A multi page sauce brand website with home, menu and contact pages.',
      tech: ['HTML', 'CSS', 'Bootstrap'],
      live: 'https://naveenprasath-14.github.io/Multi-Page-Application/',
      github: myGithub + '/Multi-Page-Application',
    },
    {
      title: 'Oreo',
      type: 'Single Page',
      description: 'A single page website for Oreo with smooth sections and nice animations.',
      tech: ['HTML', 'CSS', 'JS'],
      live: 'https://naveenprasath-14.github.io/single-page-application/',
      github: myGithub + '/single-page-application',
    },
    {
      title: 'Coffee',
      type: 'Single Page',
      description: 'A coffee shop landing page with menu and offers section.',
      tech: ['HTML', 'CSS', 'JS'],
      live: 'https://naveenprasath-14.github.io/COFFEE-SPA/',
      github: myGithub + '/COFFEE-SPA',
    },
    {
      title: 'Dharisanam Temple Booking',
      type: 'Booking System',
      description: 'A temple darshan booking system where users can select date and book slots.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      live: 'https://naveenprasath-14.github.io/Dharisanam-Temple-Booking/',
      github: myGithub + '/Dharisanam-Temple-Booking',
    },
    {
      title: 'CareerHub',
      type: 'Job Portal',
      description: 'A job portal to find jobs and apply for them easily.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      live: 'https://naveenprasath-14.github.io/CareerHub/',
      github: myGithub + '/CareerHub',
    },
    {
      title: 'ToDo-App',
      type: 'React App',
      description: 'ToDo App built with React and JSON Server.',
      tech: ['React','JavaScript','CSS'],
      live: 'https://todo-app-frontend-fmj3.onrender.com/', 
      github: myGithub + '/ToDo-App',
    },
     {
      title: 'Daily-Milk-Farm',
      type: 'React App',
      description: 'A React-based milk subscription and dairy product ordering platform.',
      tech: ['React', 'Vite', 'JavaScript','CSS'],
      live: 'https://naveenprasath-14.github.io/Daily-Milk-Farm/', 
      github: myGithub + '/Daily-Milk-Farm',
    },
    {
      title: 'AquaWorld',
      type: 'React App',
      description: 'React-based Aquarium Management & Fish Booking Platform',
      tech: ['React', 'Vite', 'JavaScript','CSS'],
      live: 'https://naveenprasath-14.github.io/AquaWorld/', 
      github: myGithub + '/AquaWorld',
    },
    {
      title: 'My Portfolio',
      type: 'This Website',
      description: 'This portfolio website. Built with React and Vite with a clean gradient design.',
      tech: ['React', 'Vite', 'JavaScript', 'Bootstrap'],
      live: 'https://naveenprasath-14.github.io/Portfolio-React/',
      github: myGithub + '/Portfolio-React',
    },
  ]

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title reveal">My Projects</h2>

        <div className="row">
          {myProjects.map((project, index) => (
            <div
              className="col-md-6 col-lg-4 mb-4 reveal"
              key={project.title}
              style={{ animationDelay: (index % 3) * 0.15 + 's' }}
            >
            
              <div className="project-card">
                <div className="project-top">{project.title}</div>

                <div className="project-body">
                  <span className="type-badge">{project.type}</span>
                  <h5 className="project-title">{project.title}</h5>
                  <p className="project-desc">{project.description}</p>

                  <div className="tech-row">
                    {project.tech.map((t) => (
                      <span className="tech-badge" key={t}>{t}</span>
                    ))}
                  </div>

                  <div className="project-buttons">
                    {project.live ? (
                      <a href={project.live} target="_blank" rel="noreferrer" className="btn-live">
                        <FaExternalLinkAlt /> Live
                      </a>
                    ) : (
                      <span className="btn-live btn-off">
                        <FaExternalLinkAlt /> Live
                      </span>
                    )}
                    <a href={project.github} target="_blank" rel="noreferrer" className="btn-git">
                      <FaGithub /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects