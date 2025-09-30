import React, { useState } from "react";
import starts from "../Assets/star_icon.png";
import startsdull from "../Assets/star_dull_icon.png";
import "./prodisplay.css";
import { ShopContext } from "../../context/ShopContect";
import { useContext } from "react";
const ProDisplay = (props) => {
  const { product } = props;
  const{addTocart}=useContext(ShopContext);
  return (
    <div className="productdisplay">
      <div className="proleft">
        <div className="prodisimglist">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="prodisimage">
          <img className="pmimg" src={product.image} alt="" />
        </div>
      </div>
      <div className="proright">
        <h1>{product.name}</h1>
        <div className="product-dstar">
          <img src={starts} alt="" />
          <img src={starts} alt="" />
          <img src={starts} alt="" />
          <img src={starts} alt="" />
          <img src={startsdull} alt="" />
          <p>(122)</p>
        </div>
        <div className="prodisprices">
          <div className="prodisripriceold">${product.old_price}</div>
          <div className="prodisripricenew">${product.new_price}</div>
        </div>
        <div className="prodescription">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, fugit ratione quisquam cum dolore eos labore laborum recusandae, quam sit a repellat, laudantium tenetur ducimus doloribus dicta. Est, tempore obcaecati.
        </div>
        <div className="prodissize">
            <h1>Select Size</h1>

            <div className="prorightsizesshop">
                <div>S</div>
                <div>M</div>
                <div>L</div>
                <div>XL</div>
                <div>XLL</div>
            </div>
        </div>
        <button onClick={()=>{addTocart(product.id)}}>ADD TO CART</button>
        <p className="rightcategoryy"><span>CATEGORY:</span>Women,T-shirt,Crop Top</p>
                <p className="rightcategoryy"><span>TAGS:</span>modern,latest,Crop Top</p>
      </div>
    </div>
  );
};

export default ProDisplay;
