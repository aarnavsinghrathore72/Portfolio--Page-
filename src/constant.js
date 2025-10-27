import htmlLogo from './assets/tech_logo/HTML.png';
import figmaLogo from './assets/tech_logo/Figma.png';
import flaskLogo from './assets/tech_logo/Flask.png';
import gitLogo from './assets/tech_logo/Git.png';
import githubLogo from './assets/tech_logo/GitHub.png';
import javascriptLogo from './assets/tech_logo/JavaScript.png';
import kerasLogo from './assets/tech_logo/Keras.png';
import machinelearningLogo from './assets/tech_logo/Machine Learning.png';
import mongodbLogo from './assets/tech_logo/MongoDB.png';
import mysqlLogo from './assets/tech_logo/MySQL.png';
import pythonLogo from './assets/tech_logo/Python.png';
import reactLogo from './assets/tech_logo/React.png';
import streamlitLogo from './assets/tech_logo/Streamlit.png';
import tailwindcssLogo from './assets/tech_logo/TailwindCSS.png';
import tensorflowLogo from './assets/tech_logo/TensorFlow.png';
import vercelLogo from './assets/tech_logo/Vercel.png';
import visualstudiocodeLogo from './assets/tech_logo/VisualStudioCode.png';
import serpapiLogo from './assets/tech_logo/SerpAPI.png';
import swayamLogo from './assets/tech_logo/Swayam.png';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Figma', logo: figmaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactLogo },
      { name: 'Flask', logo: flaskLogo },
      { name: 'Git', logo: gitLogo },
      { name: 'Git Hub', logo: githubLogo },
      { name: 'Keras', logo: kerasLogo },
      { name: 'Machine Learning', logo: machinelearningLogo },
      { name: 'Mongo DB', logo: mongodbLogo },
      { name: 'My SQL', logo: mysqlLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'Streamlit', logo: streamlitLogo },
      { name: 'Tensor Flow', logo: tensorflowLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Visual Studio Code', logo: visualstudiocodeLogo },
      { name: 'SerpAPI', logo: serpapiLogo },
      { name: 'Swayam', logo: swayamLogo }
    ],
  },
];

export const experience = [
  {
    id: 0,
    title: "United Hacks V4 Hackathon",
    company: "Open Hacks",
    duration: "Jan 17 – Jan 19, 2024",
    skills: ["Hackathon", 
             "Collaboration",
             "Innovation",
             "Problem-Solving",
             "Streamlit",
             "Python",
             "APIs"
            ]
  },

  {
    id: 1,
    title: "DevOne Hackathon",
    company: "Dev One Labs Foundation",
    duration: "October 26 - November 12, 2025",
    skills: ["Hackathon", 
             "Collaboration",
             "Innovation",
             "Problem-Solving",
             "Streamlit",
             "Python",
             "APIs"
            ]
  },

  {
    id: 1,
    title: "CBSE Science Exhibition",
    company: "Central Board of Secondary Education",
    duration: "November 7 - November 8, 2024",
    skills: ["Exhibition", 
             "Research",
             "Presentation",
              "Innovation",
              "Problem-Solving",
              "Streamlit",
              "Python",
              "APIs"
            ]
  }
];

export const projects = [
    {
      id: 0,
      title: "Macro Fit",
      description:
        "This is a simple fitness tracker app built using Streamlit and OpenAI's GPT for chatbot interactions. It allows users to input personal details, track exercise and macro data, and interact with an AI chatbot to get fitness-related advice.",
      image: streamlitLogo,
      tags: ["Streamlit", "USDA", "Python", "API"],
      github: "https://github.com/krishnapriya-n/macrofit",
    },

    {
        id: 1,
        title: "Know Your Product",
        description:
          "This is an AI-powered product recognition and information app built using Streamlit and SerpAPI (Google Search API). It allows users to upload or capture product images and instantly get real-time information such as the product name, manufacturer, pricing, nutrition facts, and official links.",
        image: serpapiLogo,
        tags: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
        github: "https://github.com/aarnavsinghrathore72/Know_Your_Product",
    },

    {
        id: 2,
        title: "Swayam: A Journey Within",
        description:
          "A personal portfolio website to showcase my projects and skills, built using React and Tailwind CSS for a modern and responsive design.",
        image: swayamLogo,
        tags: ["Streamlit", "Machine Learning", "API", "Python"],
        github: "https://github.com/aarnavsinghrathore72/Swayam",
        webapp: "https://swayam-h8dsrdzgarpynwbzkq49wv.streamlit.app/",
    },

    {
        id: 3,
        title: "Skillzy",
        description: "Skillzy is a comprehensive educational platform designed to revolutionize learning by shifting focus from traditional rote memorization to skill-based assessments and development.",
        image: pythonLogo,
        tags: ["Streamlit", "Psychology", "Python", "Data Analysis"],
        github: "https://github.com/krishnapriya-n/portfolio",
        webapp: "https://wbmxendk2uw4vgsnqrrfhk.streamlit.app/",
    },

    {
        id: 4,
        title: "Flora Scan",
        description: "Flora Scan is an innovative plant identification app that uses machine learning to help users identify plants by simply taking a photo. Built with Streamlit and TensorFlow.",
        image: floraScanLogo,
        tags: ["Streamlit", "TensorFlow", "Machine Learning", "API"],
        github: "https://github.com/aarnavsinghrathore72/Flora_Scan",
    },

];