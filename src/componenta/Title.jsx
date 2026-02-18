import React from 'react'

const Title = ({ title1, title2, sub1, sub2 }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center mb-12">
      <p className="text-gray-500 text-lg mb-5 ">
        <span className="font-bold text-gray-900 text-4xl">{sub1}</span> 
        <span className="ml-2 border-b-2 border-gray-900 pb-1 text-4xl">{sub2}</span>
      </p>
      <h1 className="text-1.5xl md:text-1xl  text-gray-900">
        {title1} <br /> 
        <span >{title2}</span>
      </h1>

    </div>
  )
}

export default Title