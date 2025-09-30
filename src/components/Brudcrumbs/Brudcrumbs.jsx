import React from 'react'
import "./brudcrumbs.css"
import arrow from "../Assets/breadcrum_arrow.png"
const Brudcrumbs = (props) => {
   const{product}=props;
  return (
   <div className="bredgrem">
    HOME <img src={arrow} alt="" />SHOP
    <img src={arrow} alt="" />{product.category}
    <img src={arrow} alt="" />{product.name}
   
   </div>
  )
}

export default Brudcrumbs