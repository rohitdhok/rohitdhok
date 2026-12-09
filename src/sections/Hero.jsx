import { Link } from "react-scroll"

function Hero() {
  return (
    <section id="hero" className='hero'>
      <div className="hero-content">
        <h1 className="hero-title">
          <span>Backend Developer</span> <br />
          <span>Building the logic behind the screen.</span>
        </h1>

        <p className="hero-bio">
          I design and build APIs and server-side applications with Express.
        </p>
        <p className="hero-name">- Rohit Dhok</p> 
      </div>
      <div className="hero-cta">
        <Link to="projects" smooth={true} offset={-100} duration={500}><p>Explore Projects</p></Link>
      </div>
    </section>
  )
}

export default Hero