// "use client"

// import { useState } from "react"
// import { motion } from "framer-motion"
// import { Check } from "lucide-react"

// export default function Pricing() {
//   const [annual, setAnnual] = useState(true)

//   const plans = [
//     {
//       name: "Basic",
//       description: "For small projects and individuals",
//       price: annual ? 1900 : 199,
//       features: ["Minimalist design", "Responsive layout", "Basic animations", "1 revision round", "14-day delivery"],
//       cta: "Get Started",
//       popular: false,
//     },
//     {
//       name: "Standard",
//       description: "For growing businesses and brands",
//       price: annual ? 3900 : 399,
//       features: [
//         "Everything in Basic",
//         "Custom brutalist design",
//         "Advanced animations",
//         "3 revision rounds",
//         "Content strategy",
//         "7-day delivery",
//       ],
//       cta: "Get Started",
//       popular: true,
//     },
//     {
//       name: "Premium",
//       description: "For established companies and enterprises",
//       price: annual ? 7900 : 799,
//       features: [
//         "Everything in Standard",
//         "Comprehensive design system",
//         "Custom functionality",
//         "Unlimited revisions",
//         "SEO optimization",
//         "Priority support",
//         "5-day delivery",
//       ],
//       cta: "Contact Us",
//       popular: false,
//     },
//   ]

//   return (
//     <section id="pricing" className="py-24 relative overflow-hidden bg-[#0a0a0a]">
//       <div className="container mx-auto px-4 md:px-8 relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="mb-16"
//         >
//           <div className="flex items-center gap-4 mb-6">
//             <div className="h-px w-12 bg-white/40"></div>
//             <div className="text-xs uppercase tracking-widest text-red-500/80">Pricing</div>
//           </div>
//           <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-red-500">
//             Simple Pricing
//             <br />
//             <span className="text-red-500/70">No Hidden Fees</span>
//           </h2>
//         </motion.div>

//         <div className="flex justify-center mb-12">
//           <div className="border-2 border-white/20 p-1 inline-flex rounded-sm backdrop-blur-sm bg-white/5">
//             <button
//               onClick={() => setAnnual(true)}
//               className={`px-6 py-2 text-sm transition-all duration-300 ${
//                 annual ? "bg-white text-red font-medium" : "text-red-500/70 hover:text-red-500"
//               }`}
//             >
//               Annual <span className="text-xs opacity-80">(Save 20%)</span>
//             </button>
//             <button
//               onClick={() => setAnnual(false)}
//               className={`px-6 py-2 text-sm transition-all duration-300 ${
//                 !annual ? "bg-white text-red font-medium" : "text-red-500/70 hover:text-red-500"
//               }`}
//             >
//               Monthly
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {plans.map((plan, index) => (
//             <div
//               key={index}
//               className={`border-2 ${
//                 plan.popular ? "border-white" : "border-white/20"
//               } p-8 relative bg-white/5 backdrop-blur-sm group hover:bg-white/10 transition-all duration-300`}
//             >
//               {plan.popular && (
//                 <div className="absolute top-0 right-0 bg-white text-red text-xs uppercase tracking-widest py-1 px-3 -mt-3 -mr-3 font-medium">
//                   Popular
//                 </div>
//               )}
//               <h3 className="text-2xl font-bold mb-2 text-red-500">{plan.name}</h3>
//               <p className="text-red-500/70 mb-6">{plan.description}</p>
//               <div className="mb-6 flex items-baseline">
//                 <span className="text-4xl font-bold text-red-500">${plan.price}</span>
//                 <span className="text-red-500/70 ml-2">{annual ? "/year" : "/month"}</span>
//               </div>
//               <ul className="space-y-4 mb-8">
//                 {plan.features.map((feature, idx) => (
//                   <li key={idx} className="flex items-start group">
//                     <Check className="w-5 h-5 mr-2 text-red-500/60 group-hover:text-red-500 flex-shrink-0 mt-0.5 transition-colors duration-300" />
//                     <span className="text-red-500/80 group-hover:text-red-500 transition-colors duration-300">{feature}</span>
//                   </li>
//                 ))}
//               </ul>
//               <button
//                 className={`w-full py-3 text-sm uppercase tracking-widest transition-all duration-300 ${
//                   plan.popular
//                     ? "bg-white text-red hover:bg-white/90"
//                     : "border-2 border-white/30 text-red-500 hover:border-white hover:bg-white/10"
//                 }`}
//               >
//                 {plan.cta}
//               </button>

//               {/* Add subtle highlight for popular plan */}
//               {plan.popular && (
//                 <div className="absolute inset-0 border-b-2 border-white opacity-20"></div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Decorative background elements */}
//       <div className="absolute top-40 left-10 w-32 h-32 border border-white/10"></div>
//       <div className="absolute bottom-20 right-10 w-48 h-48 border-2 border-white/5"></div>
//     </section>
//   )
// }

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Pencil, Search, X, Play } from "lucide-react";

interface Service {
  name: string;
  description: string;
  features: string[];
  icon: string;
  illustration: string;
  popular: boolean;
  details: {
    title: string;
    subtitle: string;
    description: string;
    list: string[];
  };
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    {
      name: "Product Development",
      description:
        "A website is the most fundamental aspect of having an online presence. We aim to help you achieve your goals by having and maintaining your digital presence with a custom website.",
      features: [
        "Modern Web Development Frameworks",
        "Responsive & Adaptive Designs",
        "Scalable & Optimized Platforms",
      ],
      icon: "www",
      illustration: "", // Placeholder; replace with actual SVG/component
      popular: false,
      details: {
        title: "Product Development",
        subtitle: "Core Competencies",
        description:
          "Outsourcing software development services allow your internal IT team to focus on core competencies such as growth and innovation.",
        list: [
          "Modern Frontend Technologies",
          "Node.js, PHP & JAVA",
          "MongoDB, PostgreSQL & MySQL",
          "DevOps",
          "Quality Assurance",
          "Product Consultancy",
        ],
      },
    },
    {
      name: "Digital Design",
      description:
        "Our brand building process begins with understanding your business goals and the target market to deliver the digital necessities for your brand to stand out from the rest.",
      features: [
        "UI/UX Design, Review & Revamp",
        "Logo Design & Brand Identity",
        "Corporate Branding",
      ],
      icon: "design",
      illustration: "", // Placeholder; replace with actual SVG/component
      popular: false,
      details: {
        title: "Digital Design & Branding",
        subtitle: "Core Services",
        description: "",
        list: [
          "UI/UX Design",
          "Logo and Branding",
          "Corporate Branding",
          "Social Media Content",
          "Print Media",
        ],
      },
    },
    {
      name: "Digital Marketing",
      description:
        "With a myriad of digital marketing services, DXER Tech is essentially here for all your marketing needs. We would like you only the best your brand deserves.",
      features: [
        "Search Engine Optimization",
        "Social Media Marketing",
        "PPC & CPC",
      ],
      icon: "seo",
      illustration: "", // Placeholder; replace with actual SVG/component
      popular: true,
      details: {
        title: "Digital Marketing",
        subtitle: "Core Services",
        description: "",
        list: [
          "On-page and Off-page SEO",
          "Social Media Marketing",
          "Content Optimization",
          "SEO Review & Analysis",
          "YouTube Optimization",
        ],
      },
    },
  ];

  const getIconComponent = (icon: string) => {
    switch (icon) {
      case "www":
        return <ExternalLink className="w-6 h-6" />;
      case "design":
        return <Pencil className="w-6 h-6" />;
      case "seo":
        return <Search className="w-6 h-6" />;
      default:
        return null;
    }
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  return (
    <>
      <section
        id="services"
        className="py-24 relative overflow-hidden bg-[#0a0a0a]"
      >
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
              <div className="h-px w-12 bg-white/40"></div>
              <div className="text-xs uppercase tracking-widest text-red-500/80">
                Services
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-red-500 mb-4">
              Digital Presence
            </h2>
            <p className="text-red-500/70 max-w-3xl mx-auto md:mx-0">
              Digital transformation of any business starts with its digital
              presence that includes multiple variables. We offer a wide range
              of digital services to businesses and organizations that are
              planning to setup or upgrade their digital presence and
              operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`border-2 ${
                  service.popular ? "border-white" : "border-white/20"
                } p-8 relative bg-white/5 backdrop-blur-sm group hover:bg-white/10 transition-all duration-300 rounded-lg`}
              >
                {service.popular && (
                  <div className="absolute top-0 right-0 bg-white text-red text-xs uppercase tracking-widest py-1 px-3 -mt-3 -mr-3 font-medium rounded-bl-lg">
                    Popular
                  </div>
                )}
                <div className="flex items-center justify-center md:justify-start mb-6">
                  <div className="p-3 bg-red-500/10 rounded-lg mr-4">
                    {getIconComponent(service.icon)}
                  </div>
                  <h3 className="text-2xl font-bold text-red-500">
                    {service.name}
                  </h3>
                </div>
                <div className="mb-6 flex justify-center md:justify-start">
                  <div className="text-6xl">{service.illustration}</div>
                </div>
                <p className="text-red-500/70 mb-6 text-center md:text-left">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start group">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2.5 mr-3 flex-shrink-0 group-hover:bg-red-400 transition-colors duration-300"></div>
                      <span className="text-red-500/80 group-hover:text-red-500 transition-colors duration-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setSelectedService(service)}
                  className="w-full md:w-auto px-6 py-3 bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300 uppercase tracking-widest text-sm font-medium rounded-md"
                >
                  READ MORE
                </button>

                {/* Add subtle highlight for popular service */}
                {service.popular && (
                  <div className="absolute inset-0 border-b-2 border-white opacity-20 rounded-b-lg"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-40 left-10 w-32 h-32 border border-white/10 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 border-2 border-white/5 rounded-full"></div>

        {/* Modal */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-[#0a0a0a] border-2 border-white/20 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 text-red-500 hover:text-red-400"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="p-8">
                  <h2 className="text-3xl font-bold text-red-500 mb-2 relative">
                    {selectedService.details.title}
                    <div className="absolute bottom-0 left-0 h-1 w-full bg-orange-500"></div>
                  </h2>
                  <h3 className="text-lg font-semibold text-red-500/80 mb-4">
                    {selectedService.details.subtitle}
                  </h3>
                  {selectedService.details.description && (
                    <p className="text-red-500/70 mb-6 leading-relaxed">
                      {selectedService.details.description}
                    </p>
                  )}
                  <ul className="space-y-3 mb-8">
                    {selectedService.details.list.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-orange-500 mr-3 flex-shrink-0 mt-1">
                          •
                        </span>
                        <span className="text-red-500/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 py-3 bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300 uppercase tracking-widest text-sm font-medium rounded-md">
                      CONTACT
                    </button>
                    <button
                      onClick={closeModal}
                      className="flex-1 py-3 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 uppercase tracking-widest text-sm font-medium rounded-md"
                    >
                      Back
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Partners/Certifications Section */}
      <section
        id="partners"
        className="py-24 relative overflow-hidden bg-[#0a0a0a]"
      >
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-white/40"></div>
              <div className="text-xs uppercase tracking-widest text-red-500/80">
                Partners & Certifications
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-red-500 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-red-500/70 max-w-2xl mx-auto">
              We're proud to be accredited and partnered with the world's
              leading cloud and web technology providers, ensuring top-tier
              expertise for your digital needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-12"
          >
            {/* Left Side: Workspace Illustration with Video */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative w-full lg:w-1/2 h-64 lg:h-80 bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center"
            >
              {/* Workspace Background Image - Replace with your local image */}
              <img
                src="/images/workspace-illustration.png"
                alt="Workspace Illustration"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />

              {/* Video on Monitor - Embedded YouTube Video */}
              <div className="relative z-10 w-full h-full bg-black rounded-md overflow-hidden shadow-lg flex items-center justify-center">
                <iframe
                  src="https://www.youtube.com/embed/PeD35QUO_Vs?autoplay=1&mute=1&loop=1&playlist=PeD35QUO_Vs&start=5&controls=0&modestbranding=1"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Digital Transformation Explained"
                ></iframe>
                {/* Optional: Play button overlay if needed (hidden since autoplay) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Play className="w-12 h-12 text-white/80 opacity-0 transition-opacity duration-300" />
                </div>
              </div>
            </motion.div>
            {/* Right Side: Partner Badges */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6"
            >
              {/* AWS Business Accredited */}
              <div className="bg-white/5 backdrop-blur-sm border-2 border-white/20 p-4 rounded-lg text-center group hover:bg-white/10 transition-all duration-300">
                <img
                  src="/aws_badge3.webp"
                  alt="AWS Business Accredited"
                  className="mx-auto  object-contain mb-2 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* AWS Cloud Economics Accredited */}
              <div className="bg-white/5 backdrop-blur-sm border-2 border-white/20 p-4 rounded-lg text-center group hover:bg-white/10 transition-all duration-300">
                <img
                  src="/aws_badge2.webp"
                  alt="AWS Cloud Economics Accredited"
                  className="mx-auto  object-contain mb-2 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* AWS Technical Accredited */}
              <div className="bg-white/5 backdrop-blur-sm border-2 border-white/20 p-4 rounded-lg text-center group hover:bg-white/10 transition-all duration-300">
                <img
                  src="/aws_badge1.webp"
                  alt="AWS Technical Accredited"
                  className="mx-auto  object-contain mb-2 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Google Cloud Agency */}
              <div className="bg-white/5 backdrop-blur-sm border-2 border-white/20 p-4 rounded-lg text-center group hover:bg-white/10 transition-all duration-300">
                <img
                  src="/wpe_badge.webp"
                  alt="Google Cloud Agency"
                  className="mx-auto object-contain mb-2 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* WP Engine Agency Member */}
              <div className="bg-white/5 backdrop-blur-sm border-2 border-white/20 p-4 rounded-lg text-center group hover:bg-white/10 transition-all duration-300">
                <img
                  src="/google_badge.webp"
                  alt="WP Engine Agency Member"
                  className="mx-auto object-contain mb-2 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* GoDaddy Pro Member */}
              <div className=" border-2 border-gray-200 p-4 rounded-lg flex items-center justify-center group hover:bg-gray-50 transition-all duration-300">
                <img
                  src="/godaddy_badge.webp"
                  alt="GoDaddy Pro Member"
                  className="object-contain mb-2 bg-white p-2 group-hover:scale-105 transition-transform duration-300 max-w-full h-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-20 right-10 w-24 h-24 border border-white/10 rounded-full"></div>
        <div className="absolute bottom-32 left-10 w-40 h-40 border-2 border-white/5 rounded-full"></div>
      </section>
    </>
  );
}