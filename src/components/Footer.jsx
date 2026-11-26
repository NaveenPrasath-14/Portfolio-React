import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Naveen Prasath</p>
      <div className="footer-icons">
        <a href="https://github.com/NaveenPrasath-14" target="_blank" rel="noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/naveen-prasath-a-5279ab416/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
      </div>
    </footer>
  )
}

export default Footer
