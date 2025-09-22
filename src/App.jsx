import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Working from './components/Working'
import Invoice from './components/Invoice'
import TestimonialSection from './components/TestimonialSection'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Working />
      <Invoice />
      <TestimonialSection />
      <Footer />
    </>
  )
}

export default App