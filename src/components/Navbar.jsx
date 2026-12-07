import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Nihal B home">Nihal<br />B.</Link>
      <nav className="main-nav" aria-label="Main navigation">
        <a className="nav-item" href="/#projects"><span>Work</span><small>Projects index</small></a>
        <NavLink className="nav-item" to="/about"><span>Portfolio</span><small>Studio work</small></NavLink>
        <a className="nav-item" href="/#projects"><span>Storage</span><small>Folders & files</small></a>
        <NavLink className="nav-item" to="/about"><span>Credits</span><small>About</small></NavLink>
        <NavLink className="nav-item" to="/contact"><span>Contact</span><small>Get in touch</small></NavLink>
      </nav>
    </header>
  )
}
