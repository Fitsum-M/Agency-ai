import React from 'react'
import logo_svg from '../assets/logo.svg';

const Footer = () => {
  return (
    <div>

<footer class="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-sm text-slate-500 bg-white pt-10">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
        <div class="sm:col-span-2 lg:col-span-1">
            <img src={logo_svg} alt="Logo" className="h-8" />
            <p class="text-sm/7 mt-6">We are a team of creators, thinkers, and builders dedicated to redefining the digital landscape. By merging human-centric design with cutting-edge technology, we transform complex business challenges into seamless digital experiences. From strategy to execution, our mission is to help brands not just grow, but lead in an ever-evolving market.</p>
        </div>
        <div class="flex flex-col lg:items-center lg:justify-center">
            <div class="flex flex-col text-sm space-y-2.5">
                <h2 class="font-semibold mb-5 text-gray-800">Company</h2>
                <a class="hover:text-slate-600 transition" href="#Home">Home</a>
                <a class="hover:text-slate-600 transition" href="#Service">Service</a>
                <a class="hover:text-slate-600 transition" href="#OurWork">Our Work</a>
                <a class="hover:text-slate-600 transition" href="#ContactUs">Contact us</a>
                
            </div>
        </div>
        <div>
            <h2 class="font-semibold text-gray-800 mb-5">Subscribe to our newsletter</h2>
            <div class="text-sm space-y-6 max-w-sm">
                <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
                <div class="flex items-center justify-center gap-2 p-2 rounded-md bg-indigo-50">
                    <input class="focus:ring-2 bg-white ring-indigo-600 outline-none w-full max-w-64 py-2 rounded px-2" type="email" placeholder="Enter your email"/>
                    <button class="bg-indigo-600 px-4 py-2 text-white rounded">Subscribe</button>
                </div>
            </div>
        </div>
    </div>
    <p class="py-4 text-center border-t mt-6 border-slate-200">
        Copyright 2025 © <a href="https://prebuiltui.com">PrebuiltUI</a> All Right Reserved.
    </p>
</footer>
    </div>
  )
}

export default Footer
