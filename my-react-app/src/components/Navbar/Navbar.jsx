import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Nav.module.css'


export default function Navbar() {
  return (
    <>
      <nav className={`navbar navbar-expand-lg ${styles.main_bg}`}>
  <div className="container p-4">
    <a className="navbar-brand text-white text-uppercase fw-bolder fs-2" href="/">Start Framework</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link text-white text-uppercase fw-bold px-2" aria-current="page" to="apout">APOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white text-uppercase fw-bold px-2" to="portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white text-uppercase fw-bold px-2" to="contact">CONTACT</NavLink>
        </li>
      </ul>
      
    </div>
  </div>
</nav>
    </>
  )
}
