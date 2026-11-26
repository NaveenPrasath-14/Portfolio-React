import { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

function Navbar() {
  
  const [menuOpen, setMenuOpen] = useState(false)
 
  const [scrolled, setScrolled] = useState(false)
  
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress((window.scrollY / total) * 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact']

  return (
    <nav className={scrolled ? 'navbar-box navbar-scrolled' : 'navbar-box'}>
      <div className="container nav-inner">
        <a href="#home" className="logo">NP</a>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navLinks.map((link) => (
            <li key={link}>
              <a href={'#' + link.toLowerCase()} onClick={() => setMenuOpen(false)}>
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="progress-bar" style={{ width: progress + '%' }}></div>
    </nav>
  )
}

export default Navbar