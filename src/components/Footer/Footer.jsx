import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-gray-900 to-black pt-20 pb-8">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      
      {/* Animated Glow Orbs */}
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -top-40 right-1/4 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      {/* Floating Particles */}
      <div className="absolute top-10 left-10 w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
      <div className="absolute top-20 right-20 w-1 h-1 bg-pink-400 rounded-full animate-bounce delay-300"></div>
      <div className="absolute bottom-20 left-20 w-3 h-3 bg-blue-400 rounded-full animate-bounce delay-700"></div>
      <div className="absolute bottom-10 right-10 w-1 h-1 bg-purple-300 rounded-full animate-bounce delay-1200"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="group">
              <h3 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Aarnav Singh Rathore
              </h3>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-xl opacity-30 -z-10 group-hover:opacity-50 transition-opacity duration-500"></div>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md mb-6">
              Full-Stack Developer & AI Enthusiast crafting digital experiences that blend innovation with elegance.
            </p>
            <div className="flex space-x-4">
              {[
                { name: 'GitHub', url: 'https://github.com/aarnavsinghrathore72', emoji: '⚡' },
                { name: 'LinkedIn', url: 'https://linkedin.com/in/aarnav-singh-rathore-087b9138b', emoji: '💼' },
                { name: 'Email', url: 'mailto:aarnavsinghrathore72@gmail.com', emoji: '✉️' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-purple-500 hover:to-pink-500 border border-gray-700 hover:border-purple-400 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/30 group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                    {social.emoji}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Navigation
            </h4>
            <ul className="space-y-3">
              {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tech Stack
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {['React', 'Python', 'Node.js', 'TensorFlow', 'MongoDB', 'Tailwind'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-2 bg-gray-800/50 text-gray-300 rounded-lg text-sm border border-gray-700 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20 hover:border-purple-400/50 hover:text-white transition-all duration-300 text-center"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Shiny Divider */}
        <div className="relative my-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-800"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-gradient-to-b from-gray-900 to-black px-6 py-2">
              <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto"></div>
            </span>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © {currentYear} Aarnav Singh Rathore.{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">
                Crafted with 💖 and lots of ☕
              </span>
            </p>
          </div>

          {/* Additional Links */}
          <div className="flex space-x-6">
            {[
              { text: 'Privacy', href: '#' },
              { text: 'Terms', href: '#' },
              { text: 'Sitemap', href: '#' }
            ].map((link) => (
              <a
                key={link.text}
                href={link.href}
                className="text-gray-400 hover:text-white text-sm transition-all duration-300 hover:scale-105"
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>

        {/* Floating CTA */}
        <div className="fixed bottom-8 right-8 z-50">
          <a
            href="#contact"
            className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-4 rounded-2xl shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 hover:rotate-12 flex items-center justify-center"
          >
            <span className="text-lg font-semibold group-hover:animate-bounce">🚀</span>
          </a>
        </div>
      </div>

      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
    </footer>
  )
}

export default Footer