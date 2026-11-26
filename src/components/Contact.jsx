import { useState } from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

function Contact() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(name, email, message)
    alert('Message sent!')
    
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section id="contact" className="section section-light">
      <div className="container">
        <h2 className="section-title reveal">Contact Me</h2>

        <div className="row">
         
          <div className="col-md-5 mb-4 reveal reveal-left">
            <h3 className="contact-big">Let's talk</h3>

            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>6383110210</span>
            </div>
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span className="email-text">naveenprasath14012004@gmail.com</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>Erode, Tamil Nadu</span>
            </div>
          </div>

       
          <div className="col-md-7 reveal reveal-right">
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
              <button type="submit" className="btn-main">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
