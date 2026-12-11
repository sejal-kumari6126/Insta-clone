import React from 'react'
import InstagramLogo from '../assets/Instagram-logo.png'
import './Navbar.css'
export default function Navbar() {
  return (
    <div className="navbar">
      <img src={InstagramLogo} className="logo" alt="Instagram logo" />
      <ul classname = "nav- menu">
        <li>SignUp</li>
        <li>SignIn</li>
        <li>Profile</li>
      </ul>
    </div>
  )
}
