import React, { useState, useRef } from 'react'
import profilePic from '../../assets/tech_logo/Profile Pic.png'

const About = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const photoRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!photoRef.current) return

    const rect = photoRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const tiltX = (y - centerY) / 25
    const tiltY = (centerX - x) / 25

    setTilt({ x: tiltX, y: tiltY })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <section id="about" className="min-h-screen flex items-center relative">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Main content */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-8 md:gap-12 lg:gap-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12 md:py-20 lg:py-28 relative z-10">
        
        {/* Left Text Section */}
        <div className="w-full lg:w-1/2 text-center lg:text-left order-2 lg:order-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-300 mb-2">Hi, I am</h2>

          {/* 🌟 Glowing Name */}
          <div className="relative inline-block mb-4 md:mb-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent animate-glow">
              Aarnav Singh Rathore
            </h1>
            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-purple-500 via-pink-400 to-purple-600 opacity-40 animate-pulse"></div>
          </div>

          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-400 mb-3 md:mb-4">
            I am a Coder & High School Student
          </h3>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed mb-4 md:mb-6">
            A passionate high school student and developer who loves turning complex problems into simple, beautiful solutions.
            While balancing academics, I specialize in creating web applications that are both functional and visually appealing.
          </p>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed">
            When I'm not coding or studying, you can find me exploring new technologies, contributing to open-source projects,
            or working on personal projects that challenge my skills and creativity as a young developer.
          </p>
        </div>

        {/* Right Tilt Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2 mb-8 lg:mb-0">
          <div
            ref={photoRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.05, 1.05, 1.05)`
            }}
          >
            <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[500px] xl:h-[500px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-4 border-purple-500/30 overflow-hidden shadow-2xl shadow-purple-500/20">
              <img
                src={profilePic}
                alt="Aarnav Singh Rathore"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Glow effect */}
            <div
              className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${(tilt.y + 10) * 5}% ${(tilt.x + 10) * 5}%, rgba(168, 85, 247, 0.3), transparent 50%)`,
                opacity: Math.abs(tilt.x) > 1 || Math.abs(tilt.y) > 1 ? 0.6 : 0
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
