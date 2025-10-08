import React, {useState} from 'react'

const images = [
  '/assets/gallery/1.jpg','/assets/gallery/2.jpg','/assets/gallery/3.jpg','/assets/gallery/4.jpg',
  '/assets/gallery/5.jpg','/assets/gallery/6.jpg','/assets/gallery/7.jpg','/assets/gallery/8.jpg',
]

export default function Gallery(){
  const [active, setActive] = useState(null)
  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-semibold text-yellow-300 mb-8 text-center">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {images.map((src,i)=>(
          <img key={i} src={src} alt={`gallery-${i+1}`} className="w-full h-40 object-cover rounded cursor-pointer" onClick={()=>setActive(i)} loading="lazy" />
        ))}
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button className="absolute top-6 right-6 text-2xl" onClick={()=>setActive(null)}>✕</button>
          <img src={images[active]} className="max-h-[85vh] rounded" />
        </div>
      )}
    </div>
  )
}
