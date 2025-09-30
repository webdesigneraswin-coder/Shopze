import React from "react";
import "./Newcollection.css";
import newcollec from "../Assets/new_collections";
import Item from "../item/Item";
const NewCollection = () => {
  return (
    <div className="newcollection">
      <h1>New Collections</h1>
      <hr />
      <div className="collections">
        {newcollec.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};

export default NewCollection;
