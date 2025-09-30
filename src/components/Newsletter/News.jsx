import React from 'react'
import "./News.css"
const News = () => {
  return (
   <div className="newsletter">
    <h1>Get Exclusive Offers on You Email</h1>
    <p>Subscribe to our newletter and stay updated</p>

    <div>
        <input type="email" placeholder='Your Email it' />
        <button>Subscribe</button>
    </div>
   </div>
  )
}

export default News