/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { Palette, ArrowRight, X, ExternalLink, ChevronDown, Github, Twitter, Linkedin, Mail } from 'lucide-react';

// --- Types ---
interface Work {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  details: string[];
}

// --- Mock Data ---
const WORKS: Work[] = [
  {
    id: 1,
    title: "Branding",
    category: "SUUPAA is a fast-casual Japanese restaurant and convenience store",
    description: "Developing a cohesive visual identity system including logo, typography and packaging applications to enhance brand storytelling and visual consistency.",
    image: "/suupaa.jpg",
    details: ["Conceptual Design", "Contemporary", "Visual Identity"]
  },
  {
    id: 2,
    title: "Package Design",
    category: "A collection of cocktail recipe card packs created for home bartenders and cocktail enthusiasts.",
    description: "Developed a cohesive and visually compelling packaging design that aligned with the brand identity and enhanced product visibility.",
    image: "/cocktail 6.jpg",
    details: ["Packaging Design", "Print Production"]
  },
  {
    id: 3,
    title: "Brand Manual",
    category: "iCare Property Brand Identity Guidelines",
    description: "Developing comprehensive brand manual and visual identity guidelines for iCare Property, ensuring brand consistency across all marketing touchpoints.",
    image: "/6.jpg",
    details: ["Brand Guidelines", "Visual Identity", "Typography", "Layout Design"]
  },
  {
    id: 4,
    title: "Brand Identity",
    category: "ImhJome is a 3D-printed furniture brand merging vibrant aesthetics with human-centered design.",
    description: "Led the design of marketing posters, brand visual identity guidelines, and offline exhibition booth environments, delivering a cohesive brand experience and strengthening audience engagement.",
    image: "Screenshot-2024-07-01-234336.png",
    details: ["Color Grading", "brand guidelines", "visual identity"]
  },
  {
    id: 6,
    title: "Marketing Collateral",
    category: "iCare Real Estate offers a complete portfolio of real estate services including sales and leasing of commercial and residential property.",
    description: "Designed a variety of print and marketing collateral, including retail window signage, direct mailers and promotional posters, to support brand promotion and customer engagement.",
    image: "/Brochures.jpg",
    details: ["Print Design", "Material Study", "Marketing Collateral Design"]
  },
  {
    id: 5,
    title: "Other Design",
    category: "Freelance Graphic Design",
    description: "Collaborated with clients to understand business objectives and translate them into effective visual solutions.",
    image: "/1ku.png",
    details: ["Web Design", "UX Design"]
  },
  {
    id: 7,
    title: "Personal Illustrations",
    category: "A collection of personal digital and traditional drawing works.",
    description: "Exploration of visual storytelling through character design, environment art, and conceptual illustrations.",
    image: "/personal1.jpg",
    details: ["Digital Illustration", "Character Design", "Concept Art"]
  },
  {
    id: 8,
    title: "Tattoo Work",
    category: "Custom tattoo designs and body art portfolio.",
    description: "Creating unique, custom tattoo designs that blend personal expression with artistic technicality.",
    image: "/_20240701232517.jpg",
    details: ["Tattoo Design", "Line Work", "Custom Art"]
  }
];

const EXPERIENCE = [
  { year: "2025 – Present", title: "Marketing Coordinator", company: "ICare Real Estate", desc: "Provided marketing, design, administrative and executive support in a real estate company, including branding, digital content creation, client coordination and office operations." },
  { year: "2023-2024", title: "Graphic Designer", company: "Lix Maker", desc: "Involved in event visual design, brand identity development and product design, including brochures, exhibition materials, logo design, website graphics and 3D modelling." },
  { year: "2022-2023", title: "Brand Identity/Marketing Assistant", company: "1ku Pet Supplies", desc: "Led design and marketing, enhancing market visibility through optimized print materials, contributing to a 28% boost in sales." },
  { year: "2018-2022", title: "Personal Projects", company: "RMIT", desc: "Completed multidisciplinary projects in animation, game and digital design, including character design, motion graphics and video editing. Collaborated on game animation projects covering visual design, scripting and budgeting, and produced editorial layout, packaging and UI/UX design projects with user-focused improvements." },
  { year: "2019-2023", title: "Bachelor of Digital Media Design", company: "RMIT University", desc: "VIC." },
  { year: "2017-2019", title: "Advanced Diploma of Screen and Media", company: "RMIT University", desc: "VIC." },
  { year: "2015-2017", title: "High School", company: "Cleveland District State High", desc: "QLD." },
];

const SKILLS = ["UI/UX", "Motion", "WebGL", "Graphic Design", "Marketing", "Branding", "Strategy", "Video Editing"];

// --- Components ---

const OpeningAnimation = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="relative w-full max-w-md px-10">
        <motion.div 
          className="h-[1px] bg-white mb-8"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "circOut" }}
        />
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
          onAnimationComplete={() => setTimeout(onComplete, 1000)}
        >
          <h1 className="font-serif italic text-4xl tracking-widest text-white/90">
            ARTISTIC EXHIBITION
          </h1>
          <p className="font-mono text-[10px] tracking-[0.3em] mt-4 text-white/40 uppercase">
            Opening Ceremony 2026
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

const BlobAvatar = () => {
  return (
    <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-8">
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <defs>
          <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#333" />
            <stop offset="100%" stopColor="#111" />
          </linearGradient>
        </defs>
        <motion.path
          fill="url(#blobGradient)"
          animate={{
            d: [
              "M45.2,-77.6C58.9,-70.6,70.7,-58.9,78.5,-45.2C86.3,-31.5,90.1,-15.7,89.4,-0.4C88.7,14.9,83.5,29.8,75.1,43.2C66.7,56.6,55.1,68.5,41.2,76.1C27.3,83.7,11.1,87, -4.5,94.8C-20.1,102.6,-35.1,114.9,-48.6,113.3C-62.1,111.7,-74.1,96.2,-82.1,79.8C-90.1,63.4,-94.1,46.1,-95.7,29.3C-97.3,12.5,-96.5,-3.8,-92.5,-19.1C-88.5,-34.4,-81.3,-48.7,-70.4,-59.8C-59.5,-70.9,-44.9,-78.8,-30.3,-84.1C-15.7,-89.4,-1.1,-92.1,14.1,-89.6C29.3,-87.1,44.5,-79.4,45.2,-77.6Z",
              "M47.5,-78.2C61.4,-72.1,72.5,-59.1,79.8,-44.5C87.1,-29.9,90.6,-13.7,90.1,2.5C89.6,18.7,85.1,34.9,76.2,48.5C67.3,62.1,54,73.1,39.1,80.3C24.2,87.5,7.7,90.9,-8.8,92.4C-25.3,93.9,-41.8,93.5,-55.8,86.5C-69.8,79.5,-81.3,65.9,-88.4,50.6C-95.5,35.3,-98.2,18.3,-97.6,1.4C-97,-15.5,-93.1,-32.3,-84.9,-46.8C-76.7,-61.3,-64.2,-73.5,-49.8,-79.4C-35.4,-85.3,-19.1,-84.9,-2.5,-80.6C14.1,-76.3,28.2,-68.1,47.5,-78.2Z",
              "M45.2,-77.6C58.9,-70.6,70.7,-58.9,78.5,-45.2C86.3,-31.5,90.1,-15.7,89.4,-0.4C88.7,14.9,83.5,29.8,75.1,43.2C66.7,56.6,55.1,68.5,41.2,76.1C27.3,83.7,11.1,87, -4.5,94.8C-20.1,102.6,-35.1,114.9,-48.6,113.3C-62.1,111.7,-74.1,96.2,-82.1,79.8C-90.1,63.4,-94.1,46.1,-95.7,29.3C-97.3,12.5,-96.5,-3.8,-92.5,-19.1C-88.5,-34.4,-81.3,-48.7,-70.4,-59.8C-59.5,-70.9,-44.9,-78.8,-30.3,-84.1C-15.7,-89.4,-1.1,-92.1,14.1,-89.6C29.3,-87.1,44.5,-79.4,45.2,-77.6Z"
            ]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          transform="translate(100 100)"
        />
      </motion.svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <img 
          src="https://i.pinimg.com/736x/9f/56/de/9f56de53910d97dfc02804cd17a83ec4.jpg" 
          alt="Avatar" 
          className="w-32 h-32 md:w-44 md:h-44 object-cover rounded-full mix-blend-luminosity opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
};

const ExperienceCard = ({ item, index }: { item: any, index: number, key?: React.Key }) => {
  return (
    <motion.div
      className="relative pl-8 pb-12 group"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Timeline Line */}
      <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10 group-last:bottom-12" />
      
      {/* Timeline Node */}
      <motion.div 
        className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-white/20 group-hover:bg-white transition-colors duration-500"
        whileHover={{ scale: 1.5 }}
      />

      <motion.div
        className="glass p-6 rounded-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:bg-white/10 group-hover:shadow-2xl group-hover:shadow-white/5"
        style={{ perspective: 1000 }}
        whileHover={{ rotateY: 5, rotateX: -2 }}
      >
        <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-2 block">
          {item.year}
        </span>
        <h3 className="font-serif text-xl mb-1 text-white/90">{item.title}</h3>
        <p className="text-sm text-white/60 mb-3">{item.company}</p>
        <p className="text-xs text-white/40 leading-relaxed italic">{item.desc}</p>
      </motion.div>
    </motion.div>
  );
};

const VerticalGallery = ({ onSelectWork }: { onSelectWork: (work: Work) => void }) => {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-32">
        <span className="font-mono text-xs tracking-[0.4em] text-white/30 uppercase mb-4 block">
          Portfolio
        </span>
        <h2 className="font-serif text-7xl md:text-8xl italic leading-tight">
          Selected <br /> Works
        </h2>
        <p className="text-white/40 max-w-sm mt-8 font-light leading-relaxed">
          A curated collection of digital experiences, visual experiments, and artistic explorations.
        </p>
      </div>

      <div className="space-y-48">
        {WORKS.map((work, index) => (
          <motion.div
            key={work.id}
            className="flex flex-col md:flex-row items-center gap-12 md:gap-24 group cursor-pointer"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
            onClick={() => onSelectWork(work)}
          >
            {/* Image Section */}
            <div className="w-full md:w-3/5 overflow-hidden rounded-2xl aspect-[16/10] bg-white/5">
              <motion.img
                src={work.image}
                alt={work.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Content Section */}
            <div className="w-full md:w-2/5 flex items-start gap-8">
              <span className="font-serif text-5xl italic text-white/10 group-hover:text-white/20 transition-colors duration-500">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-serif text-4xl italic text-white/90 mb-4 group-hover:translate-x-2 transition-transform duration-500">
                  {work.title}
                </h3>
                <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-6 leading-loose">
                  {work.category}
                </p>
                <div className="h-[1px] w-12 bg-white/20 group-hover:w-24 transition-all duration-500" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const WorkDetailModal = ({ work, onClose, onOpenFull }: { work: Work, onClose: () => void, onOpenFull: () => void }) => {
  return (
    <motion.div 
      className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/95 backdrop-blur-3xl" onClick={onClose} />
      <motion.div 
        className="relative w-full max-w-5xl glass rounded-3xl overflow-hidden flex flex-col md:flex-row h-[80vh]"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img 
            src={work.image} 
            alt={work.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <span className="font-mono text-xs tracking-widest text-white/40 uppercase mb-4 block">
            {work.category}
          </span>
          <h2 className="font-serif text-5xl italic mb-6 text-white/90">{work.title}</h2>
          <p className="text-white/60 leading-relaxed mb-8 text-lg">
            {work.description}
          </p>
          
          <div className="flex flex-wrap gap-3 mb-10">
            {work.details.map((detail, i) => (
              <span key={i} className="px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono tracking-widest uppercase text-white/40">
                {detail}
              </span>
            ))}
          </div>

          <button 
            onClick={onOpenFull}
            className="group flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-mono text-xs tracking-widest uppercase hover:bg-white/90 transition-all w-fit"
          >
            View Live Project
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const WorkDetailPage = ({ work, onBack }: { work: Work, onBack: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollXProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const images = useMemo(() => {
    if (work.id === 2) {
      return [
        { src: "/cocktail 5.jpg", desc: "Cohesive and visually compelling packaging design." },
        { src: "/cocktail 4.jpg", desc: "Detail view of the cocktail recipe card packs." },
        { src: "/cocktail 3.jpg", desc: "Typography and layout exploration for recipe cards." },
        { src: "/cocktail 2.jpg", desc: "Color palette and brand identity application." },
        { src: "/cocktail 1.jpg", desc: "Print production and material quality." },
        { src: "/cocktail 7.jpg", desc: "Complete collection of recipe card packs." },
      ];
    }
    if (work.id === 3) {
      return [
        { src: "/6.jpg", desc: "Brand manual cover and overall identity." },
        { src: "/9.jpg", desc: "Logo specifications and usage guidelines." },
        { src: "/15.jpg", desc: "Color palette and typography standards." },
        { src: "/18.jpg", desc: "Brand elements and graphic motifs." },
        { src: "/19.jpg", desc: "Grid systems and layout principles." },
        { src: "/31.jpg", desc: "Print and digital application examples." },
      ];
    }
    if (work.id === 4) {
      return [
        { src: "/png-1.png", desc: "Brand visual identity guidelines and color palette." },
        { src: "/4.png", desc: "Marketing posters and promotional materials." },
        { src: "/5.png", desc: "3D-printed furniture brand aesthetics." },
        { src: "/6.png", desc: "Human-centered design approach." },
        { src: "/7.png", desc: "Vibrant aesthetics and brand experience." },
        { src: "/8.png", desc: "Offline exhibition booth environments." },
        { src: "/9.png", desc: "Cohesive brand experience across platforms." },
      ];
    }
    if (work.id === 6) {
      return [
        { src: "/Brochures.jpg", desc: "Comprehensive marketing collateral including brochures and promotional materials." },
        { src: "/Brochures (3).jpg", desc: "Detailed brochure layout and design." },
        { src: "/Brochures (4).jpg", desc: "Photoshop." },
        { src: "/letterdrop1.jpg", desc: "Direct mailer design for local community engagement." },
        { src: "/letterdrop2.jpg", desc: "Promotional letterdrop campaign layout." },
      ];
    }
    if (work.id === 5) {
      return [
        { src: "/1ku2.png", desc: "Brand identity development for 1ku Pet Supplies." },
        { src: "/poster.jpg", desc: "Marketing poster design." },
        { src: "/Screenshot-2024-07-02-000910.png", desc: "Web and graphic design exploration." },
      ];
    }
    if (work.id === 7) {
      return [
        { src: "/personal2.png", desc: "Personal illustration exploration." },
        { src: "/personal3.png", desc: "Character concept and digital painting." },
        { src: "/personal4.png", desc: "Atmospheric environment design." },
        { src: "/personal5.jpg", desc: "Detailed texture and color study." },
        { src: "/personal6.jpg", desc: "Narrative storytelling through art." },
        { src: "/personal7.jpg", desc: "Traditional and digital hybrid techniques." },
        { src: "/personal8.png", desc: "Stylized character work." },
        { src: "/personal9.png", desc: "Expressive visual experiments." },
        { src: "/personal10.png", desc: "Conceptual world-building." },
      ];
    }
    if (work.id === 8) {
      return [
        { src: "/_20240701232517.jpg", desc: "Custom tattoo design exploration." },
        { src: "/_20240701232558.jpg", desc: "Detailed line work and composition." },
        { src: "/_20240701232455.jpg", desc: "Dynamic tattoo art concepts." },
        { src: "/Weixin Image_20260422222656_111_2.jpg", desc: "Portfolio showcase." },
      ];
    }
    return [
      { src: "/supa6.jpg", desc: "SUUPAA’s street-side presence is designed to spark curiosity and walk the line between appearing playful and sophisticated." },
      { src: "/supa4.jpg", desc: "Puffy, pill-shaped signage and a giant 3D puffer fish nod to Japan’s love for the whimsical, while the restrained use of colour keeps this polished and contemporary." },
      { src: "/supa9.jpg", desc: "Within the space, a large animated screen displays the menu for both takeaway and dine-in customers." },
      { src: "/supa8.jpg", desc: "Photography of menu." },
      { src: "/supa10.jpg", desc: "Photography of food wrap." },
      { src: "/supa5.jpg", desc: "Each SUUPAA bottle and jar is designed as a canvas for collaboration." },
      { src: "/supa3.jpg", desc: "Staff OOTD." },
      { src: "/supa11.jpg", desc: "Strong color contrast." },
      { src: "/supa2.jpg", desc: "with a dedicated space on the label for artist-driven illustrations." },
      { src: "/supa1.jpg", desc: "Photography of dine-in" },
    ];
  }, [work.id]);

  return (
    <motion.div 
      className="fixed inset-0 z-[200] bg-[#0a0a0a] flex flex-col md:flex-row overflow-hidden"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 200 }}
    >
      {work.id === 3 && (
        <a 
          href="/Icare Property Brand Manual.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="absolute top-8 right-8 z-[210] flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white/60 hover:text-white transition-all font-mono text-[10px] tracking-widest uppercase group"
        >
          Open Full PDF
          <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      )}
      {/* Left: Info */}
      <div className="w-full md:w-[400px] h-full p-12 flex flex-col justify-between border-r border-white/10 relative z-10 bg-[#0a0a0a]">
        <div>
          <button 
            onClick={onBack}
            className="mb-12 flex items-center gap-2 text-white/40 hover:text-white transition-colors font-mono text-[10px] tracking-widest uppercase"
          >
            <ArrowRight className="rotate-180" size={14} />
            Back to Gallery
          </button>
          
          <h1 className="font-serif text-5xl italic mb-8 leading-tight">{work.title}</h1>
          <div className="space-y-8">
            <div>
              <h4 className="font-mono text-[10px] tracking-widest text-white/30 uppercase mb-2">Description</h4>
              <p className="text-sm text-white/60 leading-relaxed">
                {work.id === 2 
                  ? "Each pack’s outer box features an abstract, iconic shape inspired by the world of cocktails and the spirit for each pack—an olive is used for Gin, an ice cube for Whiskey, and a lime wedge for Tequila."
                  : work.id === 3
                  ? "A comprehensive Brand Manual developed for iCare Property, detailing visual identity standards, logo applications, typography, and color systems to maintain brand integrity across all platforms."
                  : work.id === 4
                  ? "Led the design of marketing posters, brand visual identity guidelines, and offline exhibition booth environments, delivering a cohesive brand experience and strengthening audience engagement."
                  : work.id === 6
                  ? "Designed a variety of print and marketing collateral, including retail window signage, direct mailers and promotional posters, to support brand promotion and customer engagement."
                  : work.id === 7
                  ? "A deep dive into personal visual storytelling, combining various digital painting techniques and character concepts to create evocative and atmospheric illustrations."
                  : work.id === 8
                  ? "A portfolio of custom tattoo designs, focusing on intricate line work, organic forms, and personalized symbolic art created for individual clients."
                  : "Bringing everything together the SUUPAA campaign concept leans into an avant-garde, fashion-led space that playfully references 1980s corporate culture. The concept positions SUUPAA as the go-to dining option for local office workers, blending nods to Japanese corporate life with a fresh, elevated twist on Australian dining."
                }
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[10px] tracking-widest text-white/30 uppercase mb-2">Role</h4>
              <p className="text-sm text-white/60">Brand Identity, Visual Design</p>
            </div>
            <div>
              <h4 className="font-mono text-[10px] tracking-widest text-white/30 uppercase mb-2">Year</h4>
              <p className="text-sm text-white/60">2026</p>
            </div>
          </div>
        </div>

        <div className="font-mono text-[10px] tracking-[0.5em] text-white/20 uppercase">
          Project Detail View
        </div>
      </div>

      {/* Right: Horizontal Gallery */}
      <div 
        ref={containerRef}
        className="flex-1 h-full overflow-x-auto overflow-y-hidden no-scrollbar flex items-center px-12 md:px-24 gap-12 md:gap-24"
        onWheel={(e) => {
          if (containerRef.current) {
            containerRef.current.scrollLeft += e.deltaY;
          }
        }}
      >
        {images.map((img, i) => {
          const isBrandManual = work.id === 3;
          const isOtherDesignWide = work.id === 5 && (i === 0 || i === 2);
          const isAutoAspect = work.id === 7 || work.id === 8;
          
          return (
            <motion.div 
              key={i}
              className={`flex-shrink-0 ${
                isBrandManual ? 'w-[400px] md:w-[800px]' : 
                isOtherDesignWide ? 'w-[400px] md:w-[700px]' : 
                isAutoAspect ? 'w-[350px] md:w-[550px]' :
                'w-[300px] md:w-[450px]'
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ marginTop: i % 2 === 0 ? '-10%' : '10%' }}
            >
              <motion.div 
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                  isBrandManual ? 'aspect-[2000/1414]' : 
                  isOtherDesignWide ? 'aspect-[1597/962]' : 
                  isAutoAspect ? 'aspect-auto' :
                  'aspect-[3/4]'
                }`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              >
              <img 
                src={img.src} 
                alt={`Detail ${i}`} 
                className={`w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 ${isAutoAspect ? 'object-contain bg-white/5' : 'object-cover'}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
            <p className="mt-6 font-mono text-[9px] tracking-widest text-white/40 uppercase leading-relaxed">
              <span className="text-white/20 mr-2">0{i + 1}</span>
              {img.desc}
            </p>
          </motion.div>
        );
      })}
        {/* Spacer for end of scroll */}
        <div className="flex-shrink-0 w-[100px] h-full" />
      </div>

      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 h-1 bg-white origin-left z-[210]"
        style={{ scaleX }}
      />
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isOpening, setIsOpening] = useState(true);
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const [showFullDetail, setShowFullDetail] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a]">
      <AnimatePresence>
        {isOpening && <OpeningAnimation onComplete={() => setIsOpening(false)} />}
      </AnimatePresence>

      {!isOpening && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Section 1: Hero */}
          <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <motion.div 
              className="absolute inset-0 z-0"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2 }}
            >
              <img 
                src="/background.jpg" 
                alt="Hero" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-105 blur-sm hover:blur-none transition-all duration-[2s] ease-out opacity-40"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <div className="relative z-10 text-center px-6">
              <motion.span 
                className="font-mono text-xs tracking-[0.6em] text-white/40 uppercase mb-6 block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Creative Portfolio
              </motion.span>
              <motion.h1 
                className="font-serif text-7xl md:text-9xl italic tracking-tighter text-white/90"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 1 }}
              >
                Visual <br /> Poetry
              </motion.h1>
            </div>

            {/* Guide Bar */}
            <motion.div 
              className="absolute bottom-12 right-12 flex flex-col items-end gap-4"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">Explore Down</span>
                <div className="w-12 h-[1px] bg-white/20" />
              </div>
              <div className="w-[1px] h-12 bg-white/20" />
            </motion.div>
          </section>

          {/* Section 2: Profile */}
          <section className="relative py-32 px-6 md:px-24 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
              {/* Left: Sticky Profile */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-32">
                  <BlobAvatar />
                  <div className="text-center lg:text-left">
                    <h2 className="font-serif text-4xl italic mb-6 text-white/90">Jiahui Li</h2>
                    <p className="text-white/50 leading-relaxed mb-10 text-lg font-light">
                      A multidisciplinary designer focused on digital media and visual experiences. Proficient in tools such as Adobe Creative Suite, Figma, Procreate, Canvas, and Blender, with the ability to quickly adapt to new digital platforms and technologies. With a strong background in performance marketing, including paid social, and programmatic advertising, I combine data insights with visual storytelling to deliver clear and impactful presentations and strategies.
                    </p>
                    
                    <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                      {SKILLS.map((skill) => (
                        <motion.div
                          key={skill}
                          className="group flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all duration-500 cursor-default"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Palette size={14} className="text-white/40 group-hover:text-black transition-colors" />
                          <span className="font-mono text-[10px] tracking-widest uppercase">{skill}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-12 flex justify-center lg:justify-start gap-6 text-white/30">
                      <Github className="hover:text-white transition-colors cursor-pointer" size={20} />
                      <Twitter className="hover:text-white transition-colors cursor-pointer" size={20} />
                      <Linkedin className="hover:text-white transition-colors cursor-pointer" size={20} />
                      <Mail className="hover:text-white transition-colors cursor-pointer" size={20} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Timeline */}
              <div className="lg:col-span-7">
                <div className="mb-12">
                  <span className="font-mono text-xs tracking-[0.4em] text-white/30 uppercase mb-4 block">Journey</span>
                  <h2 className="font-serif text-5xl italic text-white/90">Experience</h2>
                </div>
                <div className="space-y-4">
                  {EXPERIENCE.map((item, i) => (
                    <ExperienceCard key={i} item={item} index={i} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Works (Vertical Gallery) */}
          <VerticalGallery onSelectWork={(work) => setSelectedWork(work)} />

          {/* Footer */}
          <footer className="py-24 border-t border-white/5 text-center">
            <div className="max-w-4xl mx-auto px-6">
              <h3 className="font-serif text-3xl italic mb-12 text-white/90">Let's create something <br /> extraordinary together.</h3>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
                {/* WeChat */}
                <div className="flex items-center gap-3 group relative">
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-white text-black text-[9px] font-mono tracking-widest uppercase rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-y-2 group-hover:translate-y-0 shadow-xl">
                    Add Me!
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45" />
                  </div>
                  <motion.div 
                    className="w-10 h-10 rounded-xl bg-[#07c160] flex items-center justify-center relative overflow-hidden"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.5 13C8.5 13 4 13 4 9.5C4 6 7.5 3 12 3C16.5 3 20 6 20 9.5C20 13 16.5 16 12 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 15C11 15 11 19.5 14.5 19.5C18 19.5 21 16.5 21 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="8" cy="8" r="1" fill="white"/>
                      <circle cx="12" cy="8" r="1" fill="white"/>
                      <circle cx="15" cy="15" r="0.8" fill="white"/>
                      <circle cx="18" cy="15" r="0.8" fill="white"/>
                    </svg>
                    <motion.div 
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </motion.div>
                  <div className="text-left">
                    <span className="block font-mono text-[8px] tracking-widest text-white/30 uppercase mb-0.5">WeChat</span>
                    <span className="font-sans text-xs font-medium tracking-tight text-white/80">ufo2461</span>
                  </div>
                </div>

                {/* Xiaohongshu */}
                <a 
                  href="https://xhslink.com/m/9eyxXgx1jXk" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 group cursor-pointer relative"
                >
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-white text-black text-[9px] font-mono tracking-widest uppercase rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-y-2 group-hover:translate-y-0 shadow-xl">
                    Visit Profile
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45" />
                  </div>
                  <motion.div 
                    className="w-10 h-10 rounded-xl bg-[#ff2442] flex items-center justify-center relative overflow-hidden"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-[10px] font-bold text-white">小红书</span>
                    <motion.div 
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </motion.div>
                  <div className="text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="block font-mono text-[8px] tracking-widest text-white/30 uppercase">Xiaohongshu</span>
                      <ExternalLink size={8} className="text-white/20 group-hover:text-white/50 transition-colors" />
                    </div>
                    <span className="font-sans text-xs font-medium tracking-tight text-white/80 group-hover:text-white transition-colors">猫本针针扎</span>
                  </div>
                </a>

                {/* Instagram */}
                <a 
                  href="https://www.instagram.com/ikukeke43/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group cursor-pointer relative"
                >
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-white text-black text-[9px] font-mono tracking-widest uppercase rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-y-2 group-hover:translate-y-0 shadow-xl">
                    Visit Profile
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45" />
                  </div>
                  <motion.div 
                    className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center relative overflow-hidden"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                    <motion.div 
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </motion.div>
                  <div className="text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="block font-mono text-[8px] tracking-widest text-white/30 uppercase">Instagram</span>
                      <ExternalLink size={8} className="text-white/20 group-hover:text-white/50 transition-colors" />
                    </div>
                    <span className="font-sans text-xs font-medium tracking-tight text-white/80 group-hover:text-white transition-colors">ikukeke43</span>
                  </div>
                </a>
              </div>

              <p className="mt-20 font-mono text-[10px] tracking-[0.5em] text-white/20 uppercase">
                © 2026 Artistic Portfolio. All Rights Reserved.
              </p>
            </div>
          </footer>
        </motion.main>
      )}

      {/* Modals & Detail Pages */}
      <AnimatePresence>
        {selectedWork && !showFullDetail && (
          <WorkDetailModal 
            work={selectedWork} 
            onClose={() => setSelectedWork(null)} 
            onOpenFull={() => setShowFullDetail(true)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFullDetail && selectedWork && (
          <WorkDetailPage 
            work={selectedWork} 
            onBack={() => setShowFullDetail(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
