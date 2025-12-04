"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export default function Service() {
  const [activeIndex, setActiveIndex] = useState(0)

  const projects = [
    {
      title: "Cloud Readiness",
      subtitle: "94% of businesses that adapted migrated to cloud claimed an improvement in operations after switching to the cloud",
      image: "/cloud-ready.webp",
      year: "2025",
    },
    {
      title: "Open Source Technologies",
      subtitle: "Along with its technical advantages, open source also ensures cost efficiency, reliability, flexibility and scalibility",
      image: "/open-source.webp",
      year: "2025",
    },
    {
      title: "Compliance & Governance",
      subtitle: "91% of businesses claim that cloud makes it easier to meet and govern complaince requirements and ensures transparency",
      image: "/governance.webp",
      year: "2025",
    },
   
  ]

  return (
    <section id="Service" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
         
          <div className="flex flex-col md:flex-row md:items-end justify-between">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 md:mb-0 text-red-500">
             About Us
              <br />
              <span className="text-red-500/70 text-2xl md:text-2xl font-bold tracking-tighter mb-4 md:mb-0"> Digital Transformation as a Service</span>
            </h2>
            
            {/* <button className="border-2 border-white/20 px-6 py-3 text-sm uppercase tracking-widest text-red-500/80 hover:border-white hover:text-red-500 hover:bg-white/5 transition-all duration-300 flex items-center group">
              View All Service
              <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </button> */}
            
          </div>
           <div className="flex items-center mt-10 gap-4 mb-6">
            <div className="h-px w-12 bg-white/40"></div>
            <div className="text-xs uppercase tracking-widest text-red-500/80">Modern businesses require next-generation strategy and governance for Digital Transformation. Without a sturdy yet flexible policy, businesses are unable to obtain seamless transformation resulting in a struggling environment.</div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div className="relative aspect-[4/3] overflow-hidden border-2 border-white/20 mb-4 group-hover:border-white/50 transition-all duration-300">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="p-8 object-contain  filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-red/40 group-hover:bg-red/20 transition-colors"></div>
                
                {/* Year badge with improved visibility */}
                <div className="absolute top-4 right-4 bg-red/60 backdrop-blur-sm px-3 py-1 text-xs uppercase tracking-widest text-red-500/90 border border-white/20">
                  {project.year}
                </div>
                
                {/* Overlay content that appears on hover */}
                {/* <div className="absolute bottom-0 left-0 w-full p-4 bg-red/60 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-xs uppercase tracking-widest text-red-500/80 mb-1">View Project</div>
                </div> */}
              </div>
              
              {/* Project title with enhanced styling */}
              <h3 className="text-2xl font-bold tracking-tighter text-red-500 group-hover:translate-x-2 transition-transform duration-300">{project.title}</h3>
              <p className="text-red-500/70 group-hover:text-red-500/90 transition-colors">{project.subtitle}</p>
              
              {/* Animated underline on hover */}
              <div className="h-px w-0 bg-white group-hover:w-20 transition-all duration-300 mt-2"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-40 right-0 w-32 h-32 border border-white/10"></div>
      <div className="absolute bottom-20 left-0 w-48 h-48 border border-white/5"></div>
    </section>
  )
}
