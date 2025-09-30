import React, { useContext } from "react";
import rem from "../Assets/cart_cross_icon.png";
import "./Cartitem.css";

import { ShopContext } from "../../context/ShopContect";
const Cartitem = () => {
  const { all_product, cartItem, removeCart ,gettotalamount} = useContext(ShopContext);
  return (
    <div className="cartitems">
      <div className="cartitem-format-main">
        <p>Produccts</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      <div>
        {all_product.map((e) => {
          if (cartItem[e.id] > 0) {
            return (
              <div className="cartitems-format cartitem-format-main">
                <img src={e.image} alt="" className="carticon" />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className="cartitemquan">{cartItem[e.id]}</button>
                <p>${e.new_price * cartItem[e.id]}</p>
                <img
                  src={rem}
                  onClick={() => removeCart(e.id)}
                  alt=""
                  className="rem"
                />
                <hr />
              </div>
            );
          }
          return null;
        })}

        <div className="cart-down">
          <div className="total">
            <h1>Cart Totals</h1>
            <div>
              <div className="totalitem">
                <p>Subtotal</p>
                <p>${gettotalamount()}</p>
              </div>
              <hr />
              <div className="totalitem">
                <p>Shipping Fee</p>
                <p>Free</p>
              </div>
              <hr />
              <div className="totalitem">
                <h3>Total</h3>
                <h3>${gettotalamount()}</h3>
              </div>
              <hr />
            </div>
          </div>
          <button className="po">PROCESSED TO CHECKOUT</button>
        </div>
        <div className="cartitems-promo">
          <p>if you have a promo code Enter to here</p>
          <div className="promobox">
            <input type="text" placeholder="Promo code"  />
            <button>Submit</button>


          </div>
        </div>
      </div>
    </div>
  );
};

export default Cartitem;
