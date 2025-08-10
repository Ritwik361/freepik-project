import React from 'react'
import { assets } from '../assets/assets'   // ✅ assets import
import {motion} from 'framer-motion'

const Description = () => {
  return (
    <motion.div 
     initial={{opacity:0.2,y:100}}
     transition={{duration:1}}
     whileInView={{opacity:1,y:0}}
     viewport={{once:true}}

    className="flex flex-col items-center justify-center my-24 p-6 sm:px-28 text-center">
      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-semibold mb-2">Create AI Images</h1>
      <p className="text-gray-500 mb-8">Turn your imagination into stunning visuals</p>

      {/* Image */}
      <div>
        <img 
          src={assets.sample_img_1} 
          alt="Sample" 
          className="w-80 xl:w-96 rounded-lg shadow-md"
        />
      </div>

      {/* Tagline */}
      <h2 className="text-2xl sm:text-3xl font-semibold mt-10 mb-4 text-blue-600">
        Introducing the AI-powered Text to Image Generator
      </h2>

      {/* Paragraph */}
      <p className="text-gray-700 max-w-2xl leading-relaxed">
        Freepik-AI brings your imagination to life with its powerful AI-driven text-to-image generator. 
        Simply type a description and watch as stunning, high-quality visuals are created in seconds — 
        perfect for designers, creators, and storytellers.
      </p>
    </motion.div>
  )
}

export default Description
