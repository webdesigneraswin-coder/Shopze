import React from 'react'
import "./Css/login.css"
const LoginSignup = () => {
  return (
    <div className="loginsign">
      <div className="loginsignupcontainer">
        <h1>Signup</h1>
        <div className="loginsignup-fields">
          <input type="text" placeholder='Your Name'  />
          <input type="email" placeholder='Emailaddress' />
          <input type="password" placeholder='Password' />

        </div>
        <button>Continue</button>
        <p className="login-signup-login">Alredy have an account ? <span>Login here</span></p>
      <div className="logibsignup-agree">


        <input type="checkbox" name='' id='' />
        <p>By continuing i agree to the terms of use &privacy policy.</p>

      </div>
      </div>
    </div>
  )
}

export default LoginSignup