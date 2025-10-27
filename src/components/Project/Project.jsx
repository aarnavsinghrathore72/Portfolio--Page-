import React, { useState } from 'react'
import streamlitLogo from '../../assets/tech_logo/Streamlit.png'
import serpapiLogo from '../../assets/tech_logo/SerpAPI.png'
import swayamLogo from '../../assets/tech_logo/Swayam.png'
import pythonLogo from '../../assets/tech_logo/Python.png'
import floraScanLogo from '../../assets/tech_logo/Flora Scan.png'
import machinelearningLogo from '../../assets/tech_logo/Machine Learning.png'

export const projects = [
  {
    id: 0,
    title: "Macro Fit",
    description: "A simple fitness tracker app built using Streamlit and OpenAI's GPT for chatbot interactions. It allows users to input personal details, track exercise and macro data, and interact with an AI chatbot to get fitness-related advice.",
    image: streamlitLogo,
    tags: ["Streamlit", "USDA", "Python", "API"],
    github: "https://github.com/krishnapriya-n/macrofit",
  },
  {
    id: 1,
    title: "Know Your Product",
    description: "An AI-powered product recognition and information app built using Streamlit and SerpAPI (Google Search API). It allows users to upload or capture product images and instantly get real-time information such as the product name, manufacturer, pricing, nutrition facts, and official links.",
    image: serpapiLogo,
    tags: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
    github: "https://github.com/aarnavsinghrathore72/Know_Your_Product",
  },
  {
    id: 2,
    title: "Swayam: A Journey Within",
    description: "A personal portfolio website to showcase my projects and skills, built using React and Tailwind CSS for a modern and responsive design.",
    image: swayamLogo,
    tags: ["React", "Tailwind CSS", "Vercel", "Portfolio"],
    github: "https://github.com/aarnavsinghrathore72/Swayam",
    webapp: "https://swayam-h8dsrdzgarpynwbzkq49wv.streamlit.app/",
  },
  {
    id: 3,
    title: "Skillzy",
    description: "Skillzy is an educational platform designed to shift learning from rote memorization to skill-based assessments. It uses data-driven insights and psychological profiling to enhance learning outcomes.",
    image: pythonLogo,
    tags: ["Streamlit", "Psychology", "Python", "Data Analysis"],
    github: "https://github.com/krishnapriya-n/portfolio",
    webapp: "https://wbmxendk2uw4vgsnqrrfhk.streamlit.app/",
  },
  {
    id: 4,
    title: "Flora Scan",
    description: "An innovative plant identification app that uses machine learning to identify plants from photos. Built with Streamlit and TensorFlow, it demonstrates real-world CV and ML integration.",
    image: floraScanLogo,
    tags: ["Streamlit", "TensorFlow", "Machine Learning", "API"],
    github: "https://github.com/aarnavsinghrathore72/Flora_Scan",
  },
  {
    id: 5,
    title: "Neuro Scan",
    description: "Neuro Scan is an AI-based brain anomaly detection system that uses computer vision and machine learning to analyze EEG and MRI data. Originally built with Python (CustomTkinter + OpenCV + TensorFlow) and now being developed into a Node.js + Tailwind + Anime.js web app for clinical scalability.",
    image: machinelearningLogo,
    tags: ["Python", "OpenCV", "TensorFlow", "Node.js", "Tailwind", "AI"],
    github: "https://github.com/aarnavsinghrathore72/Neuro_Scan",
  },
]

const Project = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  const handleProjectClick = (project) => {
    setSelectedProject(project)
  }

  const handleCloseExpanded = () => {
    setSelectedProject(null)
  }

  // Close modal when clicking outside
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseExpanded()
    }
  }

  // Close modal with Escape key
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleCloseExpanded()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <section id="projects" className="min-h-screen flex items-center py-10 lg:py-20 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Animated Glow Elements - Hidden on mobile */}
      <div className="hidden sm:block absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="hidden sm:block absolute bottom-20 right-10 w-48 sm:w-96 h-48 sm:h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 relative z-10">
        {/* Enhanced Section Title */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6 relative z-10">
              Projects
            </h2>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-xl sm:blur-2xl opacity-40 -z-0 animate-pulse"></div>
          </div>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed bg-gray-900/30 backdrop-blur-sm py-3 sm:py-4 px-4 sm:px-6 rounded-xl sm:rounded-2xl border border-gray-700/50">
            Some of my <span className="text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text font-semibold">recent work</span> and personal projects
          </p>
        </div>

        {/* Projects Grid with Uniform Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => handleProjectClick(project)}
              className="group relative cursor-pointer transform hover:scale-105 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card Glow Effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-2xl sm:rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl sm:rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10"></div>
              
              {/* Main Card - Uniform Height and Spacing */}
              <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-xl border border-gray-700/30 rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 relative overflow-hidden h-full flex flex-col">
                
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                <div className="absolute inset-[2px] rounded-2xl sm:rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 -z-10"></div>

                {/* Project Image with Glow - Fixed Height */}
                <div className="flex items-center justify-center mb-6 h-28 sm:h-32 relative flex-shrink-0">
                  <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-20 w-20 sm:h-24 sm:w-24 object-contain group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 filter drop-shadow-2xl"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = e.target.parentElement.querySelector('.fallback');
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div className="fallback w-20 h-20 sm:w-24 sm:h-24 hidden items-center justify-center">
                    <div className="text-gray-400 text-xl sm:text-2xl font-bold bg-gray-800 rounded-full w-full h-full flex items-center justify-center border border-gray-700">
                      {project.title.charAt(0)}
                    </div>
                  </div>
                </div>

                {/* Project Title - Fixed Height */}
                <div className="mb-4 flex-shrink-0">
                  <h3 className="text-xl sm:text-2xl font-black text-white text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 group-hover:bg-clip-text transition-all duration-500 leading-tight min-h-[3rem] flex items-center justify-center">
                    {project.title}
                  </h3>
                </div>

                {/* Project Tags - Consistent Spacing */}
                <div className="flex flex-wrap gap-2 justify-center mt-auto pt-4">
                  {project.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-2 bg-gray-800/50 text-gray-300 rounded-xl text-sm font-medium border border-gray-700/50 hover:bg-gradient-to-r hover:from-purple-500/30 hover:to-pink-500/30 hover:border-purple-400/50 hover:text-white hover:scale-105 transition-all duration-300 backdrop-blur-sm flex-shrink-0"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-3 py-2 bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-200 rounded-xl text-sm font-medium border border-purple-400/30 hover:from-purple-500/50 hover:to-pink-500/50 hover:scale-105 transition-all duration-300 flex-shrink-0">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Hover Indicator */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-ping"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Expanded Project View */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-2xl"
          onClick={handleBackdropClick}
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10"></div>
          
          <div className="relative w-full h-full max-w-6xl max-h-[90vh] sm:max-h-[85vh] flex flex-col lg:flex-row bg-gradient-to-br from-gray-900/90 to-gray-800/70 rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden border border-gray-600/30 backdrop-blur-2xl shadow-2xl">
            {/* Enhanced Close Button */}
            <button
              onClick={handleCloseExpanded}
              className="absolute top-2 sm:top-4 lg:top-6 right-2 sm:right-4 lg:right-6 z-50 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-red-500/20 hover:to-pink-500/20 border border-gray-600/50 hover:border-red-400/50 rounded-lg sm:rounded-xl lg:rounded-2xl flex items-center justify-center text-white hover:text-red-400 transition-all duration-500 hover:scale-110 hover:rotate-90 shadow-2xl backdrop-blur-sm"
            >
              <span className="text-sm sm:text-base lg:text-xl font-bold">✕</span>
            </button>

            {/* Project Content */}
            <div className="flex-1 p-4 sm:p-6 lg:p-12 overflow-y-auto order-2 lg:order-1">
              <div className="max-w-2xl">
                {/* Project Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4 sm:mb-6">
                  {selectedProject.title}
                </h2>

                {/* Project Description */}
                <p className="text-gray-200 text-sm sm:text-base lg:text-xl leading-relaxed mb-6 sm:mb-8 lg:mb-12 bg-gray-800/30 backdrop-blur-sm p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-700/50">
                  {selectedProject.description}
                </p>

                {/* Project Tags */}
                <div className="mb-6 sm:mb-8 lg:mb-12">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-4 sm:mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4">
                    {selectedProject.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 sm:px-4 lg:px-6 py-2 sm:py-2 lg:py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 rounded-lg sm:rounded-xl lg:rounded-2xl text-xs sm:text-sm lg:text-base font-semibold border border-purple-500/30 hover:from-purple-500/40 hover:to-pink-500/40 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative px-4 sm:px-6 lg:px-8 py-3 sm:py-3 lg:py-4 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg sm:rounded-xl lg:rounded-2xl border border-gray-600 hover:border-purple-400 transition-all duration-500 flex items-center justify-center sm:justify-start gap-2 sm:gap-3 overflow-hidden text-sm sm:text-base"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <span className="relative z-10 font-semibold">GitHub</span>
                      <span className="relative z-10 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">↗</span>
                    </a>
                  )}
                  {selectedProject.webapp && (
                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative px-4 sm:px-6 lg:px-8 py-3 sm:py-3 lg:py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg sm:rounded-xl lg:rounded-2xl border border-purple-400/50 transition-all duration-500 flex items-center justify-center sm:justify-start gap-2 sm:gap-3 overflow-hidden shadow-xl sm:shadow-2xl hover:shadow-purple-500/50 text-sm sm:text-base"
                    >
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <span className="relative z-10 font-semibold">Live Demo</span>
                      <span className="relative z-10 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">🚀</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Enhanced Transparent Side Panel */}
            <div className="w-full lg:w-2/5 h-48 sm:h-64 lg:h-auto bg-gradient-to-b from-purple-500/15 via-pink-500/10 to-blue-500/15 backdrop-blur-2xl border-b lg:border-b-0 lg:border-l border-gray-600/30 p-4 sm:p-6 lg:p-12 flex items-center justify-center relative overflow-hidden order-1 lg:order-2">
              {/* Side Panel Glow Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-pink-400"></div>
              
              <div className="text-center relative z-10">
                <div className="relative inline-block">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-24 h-24 sm:w-32 sm:h-32 lg:w-64 lg:h-64 object-contain mx-auto mb-4 sm:mb-6 lg:mb-8 filter drop-shadow-2xl"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = e.target.parentElement.querySelector('.fallback-modal');
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div className="fallback-modal w-24 h-24 sm:w-32 sm:h-32 lg:w-64 lg:h-64 hidden items-center justify-center">
                    <div className="text-gray-400 text-2xl sm:text-4xl lg:text-6xl font-bold bg-gray-800 rounded-full w-full h-full flex items-center justify-center border border-gray-700">
                      {selectedProject.title.charAt(0)}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl sm:blur-2xl opacity-30"></div>
                </div>
                <div className="text-white/70 text-xs sm:text-sm bg-gray-800/30 backdrop-blur-sm py-2 sm:py-3 px-3 sm:px-6 rounded-lg sm:rounded-2xl border border-gray-700/50">
                  Click outside or press ESC to close
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Project