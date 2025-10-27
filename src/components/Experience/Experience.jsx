import React from 'react'

export const experience = [
  {
    id: 0,
    title: "United Hacks V4 Hackathon",
    company: "Open Hacks",
    duration: "Jan 17 – Jan 19, 2024",
    description: "Participated in a competitive hackathon, developing innovative solutions using modern web technologies and collaborating with team members to create a winning project.",
    skills: ["Hackathon", "Collaboration", "Innovation", "Problem-Solving", "Streamlit", "Python", "APIs"]
  },
  {
    id: 1,
    title: "DevOne Hackathon",
    company: "Dev One Labs Foundation",
    duration: "October 26 - November 12, 2025",
    description: "Competed in a development hackathon, creating cutting-edge applications and working collaboratively to solve complex problems within tight deadlines.",
    skills: ["Hackathon", "Collaboration", "Innovation", "Problem-Solving", "Streamlit", "Python", "APIs"]
  },
  {
    id: 2,
    title: "CBSE Science Exhibition",
    company: "Central Board of Secondary Education",
    duration: "November 7 - November 8, 2024",
    description: "Presented innovative projects at a national science exhibition, demonstrating technical expertise and research capabilities to judges and attendees.",
    skills: ["Exhibition", "Research", "Presentation", "Innovation", "Problem-Solving", "Streamlit", "Python", "APIs"]
  }
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center py-20"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-20">
          <div className="relative inline-block">
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4 relative z-10 animate-gradient">
              Experience
            </h2>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-xl opacity-30 -z-0 animate-pulse"></div>
          </div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            My <span className="text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text font-semibold">professional journey</span> and achievements
          </p>
        </div>

        <div className="w-full flex flex-col gap-8">
          {experience.map((exp, index) => (
            <div 
              key={exp.id}
              className="group relative overflow-hidden"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10"></div>
              
              {/* Main card */}
              <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/70 border border-gray-700/50 rounded-2xl p-8 backdrop-blur-xl hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 group-hover:scale-[1.02] relative overflow-hidden">
                
                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 -z-10"></div>
                
                {/* Title and Company */}
                <div className="mb-6 relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 group-hover:bg-clip-text transition-all duration-300">
                    {exp.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <p className="text-purple-400 font-medium bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 group-hover:bg-purple-500/20 group-hover:border-purple-400/40 transition-all duration-300">
                      {exp.company}
                    </p>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
                
                {/* Duration */}
                <div className="mb-6 relative z-10">
                  <span className="text-gray-400 text-sm font-medium bg-gray-800/50 px-3 py-1 rounded-full border border-gray-700/50">
                    {exp.duration}
                  </span>
                </div>
                
                {/* Description */}
                <div className="mb-8 relative z-10">
                  <p className="text-gray-300 leading-relaxed text-justify group-hover:text-gray-200 transition-colors duration-300">
                    {exp.description}
                  </p>
                </div>
                
                {/* Animated Divider */}
                <div className="relative my-8">
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent group-hover:via-purple-400 transition-all duration-500"></div>
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
                </div>
                
                {/* Skills Section */}
                <div className="relative z-10">
                  <h4 className="text-lg font-semibold text-white mb-6 text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 group-hover:bg-clip-text transition-all duration-300">
                    Technologies & Skills
                  </h4>
                  
                  {/* Skills grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {exp.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="px-4 py-2 bg-gray-800/40 text-gray-300 rounded-xl text-sm font-medium text-center border border-gray-700/50 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20 hover:border-purple-400/30 hover:text-white hover:scale-105 transition-all duration-300 backdrop-blur-sm group/skill relative overflow-hidden"
                      >
                        {/* Skill glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                        <span className="relative z-10">{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bounce"></div>
                <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bounce delay-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience