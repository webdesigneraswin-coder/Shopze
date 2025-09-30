import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContect'
import { useParams } from 'react-router-dom';
import Brudcrumbs from '../components/Brudcrumbs/Brudcrumbs';
import ProDisplay from '../components/ProductDisplay/ProDisplay';
import Desc from '../components/Descriptionbox/Desc';
import RelatedProduct from '../components/Relatedproduct/Related';

const Product = () => {
  const{all_product}=useContext(ShopContext);
  const{productId}=useParams();
  const product=all_product.find((e)=>e.id===Number(productId));
  return (
<div>
     <Brudcrumbs product={product}/>
     <ProDisplay product={product}/>
     <Desc/>
     <RelatedProduct/>
</div>
  )
}

export default Product