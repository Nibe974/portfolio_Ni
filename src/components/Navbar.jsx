import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Nihal B home">
        NIHAL B.
      </Link>
      <a className="nav-work" href="/#projects">WORK</a>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/about">ABOUT</NavLink>
        <NavLink to="/contact">CONTACT</NavLink>
      </nav>
    </header>
  )
}
