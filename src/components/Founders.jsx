import React from 'react'
import founders from '../data/founders'
import { motion } from 'framer-motion'

export default function Founders(){
  return (
    <div className="py-16 container mx-auto px-4">
      <h2 className="text-3xl font-semibold text-yellow-300 mb-8 text-center">Meet Our Founders</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {founders.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="bg-zinc-900 rounded-xl p-6 text-center"
          >
            <img src={f.img} alt={f.name} className="w-28 h-28 rounded-full mx-auto object-cover bg-yellow-50 p-2" />
            <h3 className="mt-4 font-semibold">{f.name}</h3>
            <p className="text-sm text-zinc-400">{f.role}</p>
            <p className="mt-2 text-sm italic text-zinc-300">"{f.quote}"</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
