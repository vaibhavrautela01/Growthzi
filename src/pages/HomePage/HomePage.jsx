import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Header from '../../components/Header/Header'
import Services from '../../components/Services/Services'
import './HomePage.css'

function Homepage() {
  return (
    <div className='HomePage-header'>
        <Navbar />
        <Header />
        <Services />
    </div>
  )
}

export default Homepage
