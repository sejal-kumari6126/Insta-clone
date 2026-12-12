import React from 'react'
import InstagramLogo from '../assets/Instagram-logo.png'
import './SignIn.css'
export default function SignIn() {
  return (
    <div className="signin">
      <div>
        <div className="loginForm">
          <img className="loginLogo" src={InstagramLogo} alt="Instagram logo" />
          <div>
            <input type="email" name="email" placeholder="Email" id="email" />
          </div>
          <div>
            <input type="password" name="password" placeholder="Password" id="password" />
          </div>
          <input type="submit" id="login-btn" value="Log In" className="login-btn" />
        </div>
          <p>Don't have an account? <a href="./signUp" className="sign-up"><span>Sign up</span></a></p>
      </div>
    </div>
  )
}
