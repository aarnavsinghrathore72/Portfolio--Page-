import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="min-h-screen flex items-center py-10 lg:py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Section Title with Glow */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4 relative z-10">
              Let's Connect
            </h2>
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-2xl opacity-40 -z-0 animate-pulse"></div>
            {/* Additional Glow Layers */}
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 blur-3xl opacity-20 -z-10 animate-pulse delay-1000"></div>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? <span className="text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text font-semibold">Let's talk!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16">
          {/* Contact Info */}
          <div className="space-y-6 lg:space-y-8">
            <div className="group">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-500">
                Get In Touch
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                I'm always open to discussing new opportunities, creative projects, 
                or just having a friendly chat about technology and innovation.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-3 sm:space-y-4">
              <a 
                href="mailto:aarnavsinghrathore72@gmail.com"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-900/50 rounded-xl sm:rounded-2xl border border-gray-800 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <span className="text-white text-sm sm:text-lg">✉️</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-gray-400 text-xs sm:text-sm">Email</p>
                  <p className="text-white font-medium text-sm sm:text-base truncate">aarnavsinghrathore72@gmail.com</p>
                </div>
              </a>

              <a 
                href="https://www.linkedin.com/in/aarnav-singh-rathore-087b9138b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-900/50 rounded-xl sm:rounded-2xl border border-gray-800 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <span className="text-white text-sm sm:text-lg">💼</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-gray-400 text-xs sm:text-sm">LinkedIn</p>
                  <p className="text-white font-medium text-sm sm:text-base truncate">/in/aarnav-singh-rathore</p>
                </div>
              </a>

              <a 
                href="https://github.com/aarnavsinghrathore72"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-900/50 rounded-xl sm:rounded-2xl border border-gray-800 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <span className="text-white text-sm sm:text-lg">⚡</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-gray-400 text-xs sm:text-sm">GitHub</p>
                  <p className="text-white font-medium text-sm sm:text-base truncate">@aarnavsinghrathore72</p>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="group">
                <label className="block text-gray-400 text-xs sm:text-sm font-medium mb-2 group-focus-within:text-purple-400 transition-colors duration-300">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800/50 border border-gray-700 rounded-lg sm:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-gray-800/70 transition-all duration-300 text-sm sm:text-base"
                  placeholder="Enter your name"
                />
              </div>

              <div className="group">
                <label className="block text-gray-400 text-xs sm:text-sm font-medium mb-2 group-focus-within:text-purple-400 transition-colors duration-300">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800/50 border border-gray-700 rounded-lg sm:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-gray-800/70 transition-all duration-300 text-sm sm:text-base"
                  placeholder="Enter your email"
                />
              </div>

              <div className="group">
                <label className="block text-gray-400 text-xs sm:text-sm font-medium mb-2 group-focus-within:text-purple-400 transition-colors duration-300">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800/50 border border-gray-700 rounded-lg sm:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-gray-800/70 transition-all duration-300 resize-none text-sm sm:text-base"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg sm:rounded-xl border border-purple-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl sm:hover:shadow-2xl hover:shadow-purple-500/30 text-sm sm:text-base"
              >
                Send Message 🚀
              </button>
            </form>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-12 lg:mt-16 pt-6 sm:pt-8 border-t border-gray-800/50">
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              24/7
            </div>
            <div className="text-gray-400 text-xs sm:text-sm">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              100%
            </div>
            <div className="text-gray-400 text-xs sm:text-sm">Project Success</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              50+
            </div>
            <div className="text-gray-400 text-xs sm:text-sm">Projects Done</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              2yrs+
            </div>
            <div className="text-gray-400 text-xs sm:text-sm">Experience</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact