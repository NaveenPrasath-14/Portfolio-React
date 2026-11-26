import { FaDownload, FaArrowDown, FaReact, FaJs, FaHtml5 } from 'react-icons/fa'

function Hero() {
  
  const bubbleList = [8, 22, 38, 55, 70, 88]

  
  const marqueeList = ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React.js', 'jQuery', 'Git', 'GitHub']

  return (
    <>
      <section id="home" className="hero">
       
        {bubbleList.map((left, index) => (
          <span
            key={index}
            className="bubble"
            style={{ left: left + '%', animationDelay: index * 1.5 + 's' }}
          ></span>
        ))}

        <div className="container">
          <div className="row align-items-center">
            
            <div className="col-lg-7 hero-left">
              <p className="hero-hi">Hi, I'm</p>
              <h1 className="hero-name">
                <span>NAVEEN</span>
                <span className="outline-text">PRASATH</span>
              </h1>

            
              <div className="typing-box">
                <span className="typing-text">Full Stack Developer</span>
              </div>

              <p className="hero-about">
                I am a B.Tech AI &amp; Data Science graduate from Erode who loves building websites.
                I am learning the MERN stack and I have completed the frontend part with React.
              </p>

              <div className="hero-buttons">
               
                
                <a
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  download="Naveen_Prasath_Resume.pdf"
                  className="btn-main"
                >
                <FaDownload /> Resume
                </a>

                <a href="#projects" className="btn-outline-main">
                  View Projects <FaArrowDown />
                </a>
              </div>
            </div>

            
            <div className="col-lg-5 hero-right">
              <div className="photo-wrap">
                <div className="photo-ring"></div>
                
               <img
                 src={`${import.meta.env.BASE_URL}profile.jpg`}
                 alt="Naveen Prasath"
                 className="photo-img"
                />
               
                <FaReact className="chip chip1" />
                <FaJs className="chip chip2" />
                <FaHtml5 className="chip chip3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <div className="marquee">
        <div className="marquee-track">
          {[...marqueeList, ...marqueeList].map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>
      </div>
    </>
  )
}

export default Hero
