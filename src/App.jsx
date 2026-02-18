
import React from 'react'
import  Reveal  from "./componenta/Reveal"
import Navbar from './componenta/Navbar'
import Hero from './componenta/Hero'
import Service from './componenta/service'
import OurWork from './componenta/OurWork'
import Meetteam from './componenta/Meetteam'
import Contact from './componenta/Contact'
import Footer from './componenta/Footer'

const App = () => {
  return (
    <div className="space-y-20 p-10">
         <Navbar/>
      <Reveal direction="left">
        <Hero/>
     </Reveal>
   

      <Reveal direction="right">
         
        <Service/>
     </Reveal>
      <OurWork/>
       <Reveal direction="down">
       <Meetteam/>
      </Reveal>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App


// import { Reveal } from "./Reveal";

// function App() {
//   return (
//     <div className="space-y-20 p-10">
      
//       <Reveal direction="left">
//         <h1 className="text-5xl font-bold">This slides from the LEFT</h1>
//       </Reveal>

//       <Reveal direction="right">
//         <div className="bg-blue-600 p-10 rounded-2xl text-white">
//           <p>This box slides from the RIGHT</p>
//         </div>
//       </Reveal>

//       <Reveal direction="up">
//         <img src="your-image.jpg" className="rounded-xl" alt="Portfolio" />
//       </Reveal>

//     </div>
//   );
// }
