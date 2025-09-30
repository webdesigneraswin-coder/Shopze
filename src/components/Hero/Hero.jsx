import React from 'react'
import "./hero.css"
import hero from "../Assets/hero_image.png"
import arrowicon from "../Assets/arrow.png"
import handicon from "../Assets/hand_icon.png"
const Hero = () => {
  return (
   <div className="hero">
    <div className="heroleft">
        <h2>New Arrivals Only</h2>
        <div>
            <div className="handicon">
                <p>New</p>
                <img src={handicon} alt="" />
            </div>
            <p>collection</p>
            <p>for everyone</p>
        </div>
        <div className="latestbutton">
            <div>Latest collection</div>
            <img src={arrowicon} alt="" />
        </div>
    </div>
    <div className="heroright">
        <img src={hero} alt="" width="80%" />
    </div>
   </div>
  )
}

export default Hero