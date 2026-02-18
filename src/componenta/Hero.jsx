import React from 'react'
import Title from './Title'
import hero_img from '../assets/hero_img.png'
import coin_base from '../assets/coinbase_logo.png'
import airbub from '../assets/airbnb_logo.svg'
import google_logo from '../assets/google_logo.svg'
import microsoft_logo from '../assets/microsoft_logo.png'
import rakuten from '../assets/rakuten_logo.png'
import zoom_logo from '../assets/zoom_logo.png'

const Hero = () => {
  return (
    <div className='pt-20'>

  <div className="flex flex-col items-center justify-start mb-12 w-full">
  
  <div class="inline-flex items-center gap-3 px-3 py-1.5 bg-white border border-gray-200 rounded-full shadow-sm transform scale-90 sm:scale-100">
    
    <div className="flex -space-x-2.5 overflow-hidden">
      <img className="h-8 w-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=1"/>
      <img className="h-8 w-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=2"/>
      <img className="h-8 w-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=3"/>
      <img className="h-8 w-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=4"/>
    </div>

    <span className="text-gray-500 text-sm font-medium pr-1">
      Trusted by <span class="font-bold text-gray-800">10k+</span> people
    </span>
    
  </div>
</div>
<div className='mb-10'>
<Title sub1="Turning imagination into digital" sub2="impact."  title1="Creating meaningful connections and turning big ideas into" title2="interactive digital experiences." />
    
    </div>
    <div className="flex justify-center items-center w-full pl-20 pr-20 mb-10">
  <img src={hero_img} alt="Hero" className="w-auto h-auto" />
</div>
<div className='flex justify-center items-center'>
  <p className='text-2xl'>Trusted by Leading Companies</p>
</div>
<div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 w-full py-10  transition-all duration-500 mb-20">
  
 
  <img src={coin_base} alt="Coinbase" className="h-6 md:h-8 object-contain" />
  <img src={airbub} alt="Airbnb" className="h-6 md:h-8 object-contain" />
  <img src={google_logo} alt="Google" className="h-6 md:h-8 object-contain" />
  <img src={microsoft_logo} alt="Microsoft" className="h-6 md:h-8 object-contain" />
  <img src={rakuten} alt="Rakuten" className="h-6 md:h-8 object-contain" />
  <img src={zoom_logo} alt="Zoom" className="h-6 md:h-8 object-contain" />
  
</div>
    </div>
  )
}

export default Hero
