import React from 'react'
import events from '../data/events'

export default function Events(){
  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-semibold text-yellow-300 mb-8 text-center">Our Celebrations</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {events.map(e => (
          <div key={e.id} className="bg-zinc-900 rounded-xl overflow-hidden flex">
            <img src={e.img} alt={e.title} className="w-1/3 object-cover" />
            <div className="p-6">
              <h3 className="font-semibold text-xl">{e.title}</h3>
              <p className="text-sm text-zinc-400">{e.date} • {e.venue}</p>
              <p className="mt-3 text-zinc-300">{e.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
