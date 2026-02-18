import React from 'react'
import Title from './Title';
const Contact = () => {
  return (
    <div id='ContactUs'>
        <div>
            <Title sub1=" Contact" 
              sub2="With Us" 
              title1="Ready to Make a Move? Let’s Build Your" 
              title2=" Future Together"
              />
        </div>
      <form class="flex flex-col items-center text-sm">
    
    <div class="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px]">
        <div class="w-full">
            <label class="text-black/70" for="name">Your Name</label>
            <input class="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300" type="text" required/>
        </div>
        <div class="w-full">
            <label class="text-black/70" for="name">Your Email</label>
            <input class="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300" type="email" required/>
        </div>
    </div>

    <div class="mt-6 w-[350px] md:w-[700px]">
        <label class="text-black/70" for="name">Message</label>
        <textarea class="w-full mt-2 p-2 h-40 border border-gray-500/30 rounded resize-none outline-none focus:border-indigo-300" required></textarea>
    </div>

    <button type="submit" class="mt-5 bg-indigo-600 text-white h-12 w-56 px-4 rounded active:scale-95 transition">Send Message</button>
</form>
    </div>
 ); 
};

export default Contact




