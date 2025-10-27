import React from 'react'

// Import all logos with Option 1 paths (../../assets/tech_logo/)
import htmlLogo from '../../assets/tech_logo/HTML.png';
import figmaLogo from '../../assets/tech_logo/Figma.png';
import flaskLogo from '../../assets/tech_logo/Flask.png';
import gitLogo from '../../assets/tech_logo/Git.png';
import githubLogo from '../../assets/tech_logo/GitHub.png';
import javascriptLogo from '../../assets/tech_logo/JavaScript.png';
import kerasLogo from '../../assets/tech_logo/Keras.png';
import machinelearningLogo from '../../assets/tech_logo/Machine Learning.png';
import mongodbLogo from '../../assets/tech_logo/MongoDB.png';
import mysqlLogo from '../../assets/tech_logo/MySQL.png';
import pythonLogo from '../../assets/tech_logo/Python.png';
import reactLogo from '../../assets/tech_logo/React.png';
import streamlitLogo from '../../assets/tech_logo/Streamlit.png';
import tailwindcssLogo from '../../assets/tech_logo/TailwindCSS.png';
import tensorflowLogo from '../../assets/tech_logo/TensorFlow.png';
import vercelLogo from '../../assets/tech_logo/Vercel.png';
import visualstudiocodeLogo from '../../assets/tech_logo/VisualStudioCode.png';
import serpapiLogo from '../../assets/tech_logo/SerpAPI.png';

const Skills = () => {
  // Skills data with imported logos
  const skillsData = [
    // Frontend
    { name: 'HTML', logo: htmlLogo },
    { name: 'Tailwind CSS', logo: tailwindcssLogo },
    { name: 'JavaScript', logo: javascriptLogo },
    { name: 'React JS', logo: reactLogo },
    { name: 'Figma', logo: figmaLogo },
    
    // Backend
    { name: 'Python', logo: pythonLogo },
    { name: 'Flask', logo: flaskLogo },
    { name: 'Mongo DB', logo: mongodbLogo },
    { name: 'My SQL', logo: mysqlLogo },
    { name: 'Streamlit', logo: streamlitLogo },
    
    // Tools & ML
    { name: 'Git', logo: gitLogo },
    { name: 'Git Hub', logo: githubLogo },
    { name: 'Visual Studio Code', logo: visualstudiocodeLogo },
    { name: 'Vercel', logo: vercelLogo },
    { name: 'Tensor Flow', logo: tensorflowLogo },
    { name: 'Keras', logo: kerasLogo },
    { name: 'Machine Learning', logo: machinelearningLogo },
    { name: 'SerpAPI', logo: serpapiLogo }
  ];

  // Define skill categories
  const frontendSkills = ['HTML', 'Tailwind CSS', 'JavaScript', 'React JS', 'Figma'];
  const backendSkills = ['Python', 'Flask', 'Mongo DB', 'My SQL', 'Streamlit'];
  const toolsSkills = ['Git', 'Git Hub', 'Visual Studio Code', 'Vercel', 'Tensor Flow', 'Keras', 'Machine Learning', 'SerpAPI'];

  // Filter functions
  const filterSkills = (skillNames) => {
    return skillsData.filter(skill => skillNames.includes(skill.name));
  };

  const SkillCard = ({ title, skills }) => (
    <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 group/card relative overflow-hidden">
      {/* Card glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>
      
      <h3 className="text-2xl font-bold text-white mb-6 text-center group-hover/card:text-transparent group-hover/card:bg-gradient-to-r group-hover/card:from-purple-400 group-hover/card:to-pink-400 group-hover/card:bg-clip-text transition-all duration-500">
        {title}
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {skills.map((skill, index) => (
          <div 
            key={index}
            className="flex flex-col items-center justify-center p-3 bg-gray-900/50 rounded-lg hover:bg-gradient-to-br hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300 group/skill relative overflow-hidden"
          >
            {/* Skill glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300 -z-10"></div>
            
            <div className="flex items-center justify-center w-12 h-12 mb-2 relative z-10">
              <img 
                src={skill.logo} 
                alt={skill.name}
                className="w-8 h-8 object-contain group-hover/skill:scale-110 transition-transform duration-300 filter group-hover/skill:drop-shadow-[0_0_10px_rgba(192,132,252,0.5)]"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentElement.querySelector('.fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div 
                className="fallback w-8 h-8 hidden items-center justify-center group-hover/skill:scale-110 transition-transform duration-300"
              >
                <div className="text-gray-400 text-xs font-bold bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center group-hover/skill:text-purple-300 group-hover/skill:bg-purple-900/50 group-hover/skill:border group-hover/skill:border-purple-500/30 transition-all duration-300">
                  {skill.name.charAt(0)}
                </div>
              </div>
            </div>
            <span className="text-gray-300 text-xs font-medium text-center group-hover/skill:text-transparent group-hover/skill:bg-gradient-to-r group-hover/skill:from-purple-300 group-hover/skill:to-pink-300 group-hover/skill:bg-clip-text transition-all duration-300 relative z-10">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="min-h-screen flex items-center py-20">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Background glow elements */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 relative z-10">
              Skills
            </h2>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 blur-xl opacity-30 -z-0"></div>
          </div>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard title="Frontend" skills={filterSkills(frontendSkills)} />
          <SkillCard title="Backend" skills={filterSkills(backendSkills)} />
          <SkillCard title="Tools & ML" skills={filterSkills(toolsSkills)} />
        </div>
      </div>
    </section>
  );
};

export default Skills;