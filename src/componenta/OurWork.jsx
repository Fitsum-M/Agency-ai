import React from 'react'
import Title from './Title'
import work_dashboard from '../assets/work_dashboard_management.png'
import work_fitness from '../assets/work_mobile_app.png'
import work_mobile from '../assets/work_mobile_app.png'

const OurWork = () => {
    const serviceData = [
        {
          title: "Mobile app marketing",
          desc: "We turn bold ideas into powerful digital solutions that connect, engage...",
          image: work_mobile, 
        },
        {
          title: "Dashboard management",
          desc: "We help you execute your plan and deliver results.",
          image: work_dashboard,
        },
        {
          title: "Fitness app promotion",
          desc: "We help you create a marketing strategy that drives results.",
          image: work_fitness,
        }
      ];

  return (
    <div id='OurWork' className="py-20 scroll-mt-24">
        <Title 
            sub1="Our latest work" 
            title1="From strategy to execution, we craft digital solutions that move your" 
            title2="business forward."
        />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6 mt-12">
        
        {serviceData.map((work, index) => (
          <div key={index} className="flex flex-col group cursor-pointer">
            
            <div className="overflow-hidden rounded-3xl bg-gray-100 mb-6">
              <img 
                src={work.image} 
                alt={work.title} 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-800 transition-colors">
                {work.title}
              </h3>
              <p className="text-gray-500 text-base leading-relaxed">
                {work.desc}
              </p>
              <div className="mt-2 text-blue-800 font-semibold flex items-center gap-2">
                View Case Study 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default OurWork