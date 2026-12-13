import React from 'react'
import InstagramLogo from '../assets/Instagram-logo.png'
import './Navbar.css'
import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <div className="navbar">
      <img src={InstagramLogo} className="logo" alt="Instagram logo" />
      <ul className = "nav-menu">
        <Link to = "/signup"><li>SignUp</li></Link>
        <Link to = "/signin"><li>SignIn</li></Link>
        <Link to = "/profile"><li>Profile</li></Link>
      </ul>
    </div>
  )
}
