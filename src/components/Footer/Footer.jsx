import React from 'react'
import footerlogo from "../Assets/logo_big.png"
import "./footer.css"
import insta from "../Assets/instagram_icon.png"
import pin from "../Assets/pintester_icon.png"
import what from "../Assets/whatsapp_icon.png"
const Footer = () => {
  return (
   <div className="footer">
    <div className="footer-logo">
        <img src={footerlogo} alt="" />
        <p>SHOPPER</p>
    </div>
    <ul className="footerlinks">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contaact</li>
    </ul>
    <div className="footer-social-icon">
        <div className="footer-icon-container">
            <img src={insta} alt="" />
        </div>
              <div className="footer-icon-container">
            <img src={pin} alt="" />
        </div>
              <div className="footer-icon-container">
            <img src={what} alt="" />
        </div>
    </div>
    <div className="footer-copyright">
        <hr />
        <p>Copyright@2025 -All Reserved</p>
    </div>
   </div>
  )
}

export default Footer