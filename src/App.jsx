import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Product, { DecreaseCounter } from './components/Product'

export default function App() {
  return (
    <>
    <Header/>
    <Product/>
    <DecreaseCounter/>
    <Footer/>

    </>
  )
}
