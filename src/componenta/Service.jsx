import React from 'react'
import Title from './Title'
import content_icon from '../assets/content_icon.svg'
import marketing_icon from '../assets/marketing_icon.svg'
import socila_icon from '../assets/social_icon.svg'
const Service = () => {
    const serviceData = [
    {
      title: "Advertising",
      desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: content_icon, 
    },
    {
      title: "Content marketing",
      desc: "We help you execute your plan and deliver results.",
      icon: marketing_icon,
    },
    {
      title: "Content writing",
      desc: "We help you create a marketing strategy that drives results.",
      icon: "https://cdn-icons-png.flaticon.com/512/1055/1055644.png",
    },
    {
      title: "Social media",
      desc: "We help you build a strong social media presence and engage with your audience.",
      icon: socila_icon,
    }
  ];
  return (
    <div id='Service' className="scroll-mt-24">
      <Title sub1="How can we help?" title1="From strategy to execution, we craft digital solutions that move your" title2="business forward."/>
      <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {serviceData.map((service, index) => (
          <div 
            key={index} 
            className="flex items-center gap-6 p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex-shrink-0 w-20 h-20 rounded-full border-8 border-gray-50 flex items-center justify-center bg-white shadow-inner">
              <img src={service.icon} alt={service.title} className="w-8 h-8 object-contain opacity-80" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                {service.desc}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
    </div>
  )
}

export default Service
