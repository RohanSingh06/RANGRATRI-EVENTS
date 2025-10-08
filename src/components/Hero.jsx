import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <img src="/assets/hero.jpg" alt="hero" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/50" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6"
      >
        <h1 className="text-5xl md:text-7xl font-playfair tracking-tight text-yellow-300">Rangratri Events</h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">Crafting Unforgettable Celebrations</p>
        <a href="#gallery" className="inline-block mt-6 rounded-full px-6 py-3 bg-yellow-400 text-black font-semibold">Explore Our Work</a>
      </motion.div>
    </div>
  )
}
