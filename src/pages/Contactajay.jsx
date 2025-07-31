import React from "react";
import Layout from "../Compnents/Layout";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaPhone,
} from "react-icons/fa";

const Contactajay = () => {
  return (
    
        <div>
      <div
        className="min-h-screen flex items-center justify-center bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: "url('/contact.avif')",
        }}
      >
        <div className="bg-white/20 backdrop-blur-md rounded-xl shadow-xl p-8 max-w-2xl w-full mx-4 text-center text-gray-100">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="mb-6 text-gray-200">
            Feel free to reach out through any platform below!
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {/* GitHub */}
            <a
              href="https://github.com/Ajay122222"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:scale-110 transition-transform duration-200"
            >
              <FaGithub size={36} />
              <span className="text-xs mt-1">GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ajay-kushwaha-26902833a/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:text-blue-400 hover:scale-110 transition duration-200"
            >
              <FaLinkedin size={36} />
              <span className="text-xs mt-1">LinkedIn</span>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:text-pink-400 hover:scale-110 transition duration-200"
            >
              <FaInstagram size={36} />
              <span className="text-xs mt-1">Instagram</span>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:text-blue-300 hover:scale-110 transition duration-200"
            >
              <FaFacebook size={36} />
              <span className="text-xs mt-1">Facebook</span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://www.whatsapp.com/" // your WhatsApp number with country code
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:text-green-400 hover:scale-110 transition duration-200"
            >
              <FaWhatsapp size={36} />
              <span className="text-xs mt-1">WhatsApp</span>
            </a>

            {/* Phone */}
            <a
              href="tel:+918651808460" // your phone number with country code
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:text-yellow-200 hover:scale-110 transition duration-200"
            >
              <FaPhone size={36} />
              <span className="text-xs mt-1">+91 8651808460</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactajay;
