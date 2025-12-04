"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const testimonials = [
    {
      image: "/digitallyup-logo.webp", // Replace with actual image URL
      author: "Up Digitally",
      role: "Digitally Up is a digital marketing agency that specializes in helping businesses grow their online presence through effective marketing strategies.",
    },
    {
      image: "/transgroup-logo.webp", // Replace with actual image URL
      author: "Transgroup",
      role: "Founder, Monochrome",
    },
    {
      image: "/kpcip-logo.webp", // Replace with actual image URL
      author: "(KPCIP)",
      role: "KHYBER PAKHTUNKHWA CITIES IMPROVEMENT PROJECT (KPCIP)",
    },
    {
      image: "/sf360-logo.webp", // Replace with actual image URL
      author: "SF360",
      role: "Simple Fund 360 Knowledge Centre. Search.",
    },
    {
      image: "/aptma-logo.webp", // Replace with actual image URL
      author: "APTMA",
      role: "The All Pakistan Textile Mills Association is a trade organization representing the largest sector of Pakistan Textile encompassing.",
    },
  ]

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Auto-scroll logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        next()
      }
    }, 3000) // Auto-scroll every 3 seconds, adjust as needed

    return () => clearInterval(interval)
  }, [isPaused])

  // Pause on hover
  const handleMouseEnter = () => setIsPaused(true)
  const handleMouseLeave = () => setIsPaused(false)

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-white/40"></div>
            <div className="text-xs uppercase tracking-widest text-red-500/80">Testimonials</div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-red-500">
           Our Clients & Partners
            <br />
          
          </h2>
        </motion.div>
        <div className="max-w-4xl mx-auto">
          <div 
            className="relative border-2 border-white/20 p-8 md:p-12 bg-white/5 backdrop-blur-sm"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Removed Quote icon as it's not needed for images */}
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="min-h-[150px] flex flex-col items-center justify-center" // Adjusted min-height and centered for better logo display
                >
                  <img
                    src={testimonials[activeIndex].image}
                    alt={`${testimonials[activeIndex].author} - ${testimonials[activeIndex].role}`}
                    className="w-32 h-32 object-contain bg-slate-100 p-4 mb-8 rounded-lg shadow-lg" // Fixed: Added fixed size (w-32 h-32), object-contain for proper scaling, reduced padding from p-24 to p-4
                  />
                  <div className="mt-auto flex items-center">
                    <div className="w-12 h-px bg-white/40 mr-4"></div>
                    <div>
                      <div className="font-bold text-red-500">{testimonials[activeIndex].author}</div>
                      <div className="text-red-500/70 text-sm">{testimonials[activeIndex].role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Pagination indicator */}
            <div className="mt-8 flex items-center">
              <div className="text-red-500/60 text-sm mr-4">
                {activeIndex + 1} / {testimonials.length}
              </div>
              <div className="flex-1 h-px bg-white/20 relative">
                <motion.div
                  className="h-px bg-white absolute top-0 left-0"
                  initial={{ width: "0%" }}
                  animate={{
                    width: `${((activeIndex + 1) / testimonials.length) * 100}%`,
                  }}
                  transition={{ duration: 0.3 }}
                ></motion.div>
              </div>
            </div>
            <div className="flex justify-end mt-8 gap-4">
              <button
                onClick={prev}
                className="p-2 border-2 border-white/20 hover:border-white/60 hover:bg-white/5 transition-all duration-300 group"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-red-500/60 group-hover:text-red-500 transition-colors" />
              </button>
              <button
                onClick={next}
                className="p-2 border-2 border-white/20 hover:border-white/60 hover:bg-white/5 transition-all duration-300 group"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-red-500/60 group-hover:text-red-500 transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
     
      {/* Visual accent elements */}
      <div className="absolute top-40 right-20 w-56 h-56 border border-white/5"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 border-2 border-white/10"></div>
    </section>
  )
}