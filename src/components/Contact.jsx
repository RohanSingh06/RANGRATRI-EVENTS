import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

export default function Contact(){
  const form = useRef()
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!service || !template || !key) {
      setStatus('NO_CONFIG')
      return
    }
    emailjs.sendForm(service, template, form.current, key).then(() => {
      setStatus('SENT')
      form.current.reset()
    }, (err) => {
      setStatus('ERROR')
      console.error(err)
    })
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-semibold text-yellow-300 mb-6 text-center">Get in touch</h2>
      <div className="max-w-xl mx-auto">
        <form ref={form} onSubmit={handleSubmit} className="space-y-3">
          <input name="from_name" placeholder="Name" required className="w-full p-3 rounded bg-zinc-800" />
          <input name="from_email" type="email" placeholder="Email" required className="w-full p-3 rounded bg-zinc-800" />
          <input name="phone" placeholder="Phone" className="w-full p-3 rounded bg-zinc-800" />
          <textarea name="message" placeholder="Message" required className="w-full p-3 rounded bg-zinc-800" />
          <div>
            <button type="submit" className="px-6 py-3 rounded bg-yellow-400 text-black font-semibold">Send</button>
          </div>
          {status === 'SENT' && <p className="text-green-400">Thanks! We will contact you soon.</p>}
          {status === 'ERROR' && <p className="text-red-400">Sorry, something went wrong.</p>}
          {status === 'NO_CONFIG' && <p className="text-yellow-300">EmailJS not configured. Add VITE_EMAILJS_* env vars.</p>}
        </form>
      </div>
    </div>
  )
}
