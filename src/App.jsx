import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Founders from './components/Founders'
import Events from './components/Events'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="bg-black text-white antialiased">
      <Navbar />
      <main>
        <section id="home"><Hero/></section>
        <section id="about"><About/></section>
        <section id="founders"><Founders/></section>
        <section id="events"><Events/></section>
        <section id="gallery"><Gallery/></section>
        <section id="contact"><Contact/></section>
      </main>
      <Footer />
    </div>
  )
}
