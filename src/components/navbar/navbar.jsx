import React, { useContext, useState } from "react";
import "./navbar.css";
import logo from "../Assets/logo.png";
import carticon from "../Assets/cart_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../context/ShopContect";

const Navbar = () => {
  const[menu,setmenu]=useState("shop");
  const {gettotalcartitems}=useContext(ShopContext);
  return (
    <header className="navbar">
      <div className="navlogo">
        <img src={logo} alt="" />
              <p>SHOPPER</p>
      </div>

      <ul className="navmenu">
        <li onClick={()=>{setmenu("shop")}}><Link to="/">shop</Link> {menu==="shop"?<hr />:<></>}</li>
        <li  onClick={()=>{setmenu("mens")}}><Link to="/mens">men</Link> {menu==="mens"?<hr />:<></>}</li>
        <li  onClick={()=>{setmenu("womens")}}><Link to="/womens">women</Link>  {menu==="womens"?<hr />:<></>}</li>
        <li  onClick={()=>{setmenu("kids")}}><Link to="/kids">kids</Link>  {menu==="kids"?<hr />:<></>}</li>
      </ul>
      <div className="logincart">
        <Link to="/login">     <button>Login</button></Link>
      <Link to="/cart" > <img src={carticon} alt="" /></Link>
           <div className="navcount">{gettotalcartitems()}</div>
      </div>
      

    </header>
  );
};

export default Navbar;
