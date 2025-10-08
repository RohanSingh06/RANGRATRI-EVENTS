import React from 'react'

export default function Navbar(){
  return (
    <nav className="fixed w-full z-40 bg-black/50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-playfair text-yellow-300">Rangratri Events</div>
        <div className="space-x-6 hidden md:block">
          <a href="#home" className="hover:text-yellow-300">Home</a>
          <a href="#about" className="hover:text-yellow-300">About</a>
          <a href="#founders" className="hover:text-yellow-300">Founders</a>
          <a href="#events" className="hover:text-yellow-300">Events</a>
          <a href="#gallery" className="hover:text-yellow-300">Gallery</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </div>
      </div>
    </nav>
  )
}
