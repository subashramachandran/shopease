import React, { useState } from 'react'
import Nav from './Nav'
import Product from './Product'
import Footer from './Footer'


function Home() {
  const[search,setsearch]=useState("")

 
  return (
    <>
     
    <Nav search={search} setSearch={setsearch} />
    <Product search={search}/>
    <Footer/>
    </>
  )
}

export default Home