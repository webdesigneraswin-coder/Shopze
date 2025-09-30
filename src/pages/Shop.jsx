import React from 'react'
import Hero from '../components/Hero/Hero'
import Popular from '../components/Popular/Popular'
import Offers from '../components/offers/Offers'
import NewCollection from '../components/NewCollections/NewCollection'
import News from '../components/Newsletter/News'
import Related from '../components/Relatedproduct/Related'


const Shop = () => {
  return (
    <div>
        <Hero/>
        <Popular/>
        <Offers/>
        <NewCollection/>
        <News/>
        <Related/>
    </div>
  )
}

export default Shop