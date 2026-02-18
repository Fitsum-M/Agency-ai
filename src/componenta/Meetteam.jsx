import React from 'react'
import Title from './Title'

const Meetteam = () => {
  return (

<section id="Team" class="max-w-5xl mx-auto py-20 px-4 scroll-mt-24">
    <Title sub1="Meet Our Team" title1="From strategy to execution, our expert team is dedicated to moving your business forward." title2="business forward."/>

    <div class="grid grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-8">
        
        <div class="flex flex-col items-center group">
            <div class="relative">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200" alt="Team" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300"/>
            </div>
            <h3 class="text-lg font-bold text-slate-700 mt-4 group-hover:text-indigo-600 transition-colors">Donald Jackman</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase tracking-wide">Founder & CEO</p>
            <div class="flex gap-3 mt-3 text-slate-400">
                <a href="#" class="hover:text-indigo-500 transition-colors"><i class="fab fa-twitter"></i></a>
                <a href="#" class="hover:text-indigo-500 transition-colors"><i class="fab fa-linkedin"></i></a>
            </div>
        </div>

        <div class="flex flex-col items-center group">
            <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-all"/>
            <h3 class="text-lg font-bold text-slate-700 mt-4">Michael Brown</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase">Engineering</p>
        </div>

        <div class="flex flex-col items-center group">
            <img src="https://randomuser.me/api/portraits/men/75.jpg" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-all"/>
            <h3 class="text-lg font-bold text-slate-700 mt-4">David Thompson</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase">Developer</p>
        </div>

        <div class="flex flex-col items-center group">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-all"/>
            <h3 class="text-lg font-bold text-slate-700 mt-4">Olivia Martinez</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase">Design</p>
        </div>

        <div class="flex flex-col items-center group">
            <img src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-all"/>
            <h3 class="text-lg font-bold text-slate-700 mt-4">Liam Anderson</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase">Backend</p>
        </div>

        <div class="flex flex-col items-center group">
            <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-all"/>
            <h3 class="text-lg font-bold text-slate-700 mt-4">Jordan Lee</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase">Marketing</p>
        </div>

        <div class="flex flex-col items-center group">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-all"/>
            <h3 class="text-lg font-bold text-slate-700 mt-4">Chris Evans</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase">Operations</p>
        </div>

        <div class="flex flex-col items-center group">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200" class="size-24 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-all"/>
            <h3 class="text-lg font-bold text-slate-700 mt-4">Sarah Connor</h3>
            <p class="text-sm font-medium text-indigo-500 uppercase">Product</p>
        </div>

    </div>
</section>
  )
}

export default Meetteam
