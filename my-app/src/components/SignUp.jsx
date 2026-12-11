import React from 'react'
import InstagramLogo from '../assets/Instagram-logo.png'
export default function SignUp() {
  return (
    <div className="signup">
        <div className = "form-container">
        <img className = "signup-logo"src={InstagramLogo} alt="Instagram logo" />
        <p className = "login-para">Sign up to see photos and videos <br/> from your friends.</p>
        <div>
            <input type = "text" name= "email" placeholder = "Email" id="email"/>
        </div>
        <div>
            <input type = "text" name= "name" placeholder = "Full Name" id="name"/>
        </div>
        <div>
            <input type = "text" name= "username" placeholder = "Username" id="username"/>
        </div>
        <div>
            <input type = "password" name= "password" placeholder = "Password" id="password"/>
        </div>
        <p className ="loginPara">By signing up, you agree to our Terms and Data Policy.</p>
        <input type = "submit" id = "signup-btn" value = "Sign Up"/>
        </div>
    </div>
  )
}
