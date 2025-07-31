import React from "react";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-700 via-purple-800 to-purple-900 text-gray-200 py-8 mt-12">
      <div className="max-w-5xl mx-auto text-center space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
          About My Portfolio
        </h2>

        <div className="flex justify-center items-center space-x-2">
          <Mail size={18} />
          <a
            href="mailto:akumar005082003@gmail.com"
            className="hover:text-white transition-colors duration-300"
          >
            akumar005082003@gmail.com
          </a>
        </div>

        <div className="flex justify-center items-center space-x-4 mt-2">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/ajay-kushwaha-26902833a/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            <Twitter size={20} />
          </a>
        </div>

        <a
          href="/"
          className="inline-block text-sm text-gray-300 hover:text-white transition-colors duration-300 mt-1"
        >
          ← Back to Home Page
        </a>

        <p className="text-xs text-gray-400 mt-2">
          &copy; {new Date().getFullYear()} Ajay’s Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
