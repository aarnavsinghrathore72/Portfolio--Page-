import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {   
    const [activeSection, setActiveSection] = useState("about");
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const menu_items = [
        { id: "about", title: "About" },
        { id: "skills", title: "Skills" },
        { id: "experience", title: "Experience" },
        { id: "projects", title: "Projects" },
        { id: "contact", title: "Contact" },
    ];

    const social_media = [
        {
            id: "github",
            icon: <FaGithub size={20} />,
            link: "https://github.com/aarnavsinghrathore72",
        },
        {       
            id: "linkedin",
            icon: <FaLinkedin size={20} />,
            link: "https://www.linkedin.com/in/aarnav-singh-rathore-087b9138b/",
        },
    ];

    const handleMenuItemClick = (sectionId) => {
        setActiveSection(sectionId);
        setIsOpen(false);
        // Scroll to section
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 bg-[#0a0e23] bg-opacity-80 backdrop-blur-md transition-all duration-300 ${scrolled ? 'shadow-lg shadow-[#8245ec]/20' : 'bg-transparent shadow-none'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo - Centered like the image */}
                    <div className="text-lg sm:text-xl font-bold cursor-pointer text-white">
                        <span className="text-purple-500">&lt;</span>
                        Aarnav Singh
                        <span className="text-purple-500">/</span>
                        Rathore
                        <span className="text-purple-500">&gt;</span>
                    </div>

                    {/* Desktop Menu - Centered */}
                    <ul className="hidden md:flex space-x-8 text-gray-300">
                        {menu_items.map((item) => (
                            <li
                                key={item.id}
                                className={`cursor-pointer hover:text-purple-500 transition-colors duration-300 ${
                                    activeSection === item.id ? "text-purple-500 font-semibold" : "text-gray-300"
                                }`}
                            >
                                <button onClick={() => handleMenuItemClick(item.id)}>
                                    {item.title}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Social Links - Right side */}
                    <div className="hidden md:flex space-x-4">
                        {social_media.map((item) => (
                            <a 
                                key={item.id} 
                                href={item.link} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-gray-300 hover:text-purple-500 transition-colors duration-300"
                            >
                                {item.icon}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        className="md:hidden text-white p-2"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-[#0a0e23] border-t border-gray-800 py-4">
                        <div className="flex flex-col space-y-4">
                            {menu_items.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleMenuItemClick(item.id)}
                                    className={`text-left px-4 py-2 transition-colors duration-300 ${
                                        activeSection === item.id 
                                            ? "text-purple-500 font-semibold" 
                                            : "text-gray-300 hover:text-white"
                                    }`}
                                >
                                    {item.title}
                                </button>
                            ))}
                            
                            {/* Mobile Social Links */}
                            <div className="flex space-x-4 px-4 pt-4 border-t border-gray-800">
                                {social_media.map((item) => (
                                    <a 
                                        key={item.id} 
                                        href={item.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-gray-300 hover:text-purple-500 transition-colors duration-300"
                                    >
                                        {item.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;