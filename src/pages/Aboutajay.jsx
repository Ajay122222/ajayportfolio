
import React from "react";
import Layout from "../Compnents/Layout";

const Aboutajay = () => {
  return (
    
        <div>
      {/* Background wrapper */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4">
        <div className="backdrop-blur-md bg-white/20 rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
          <h1 className="text-center text-4xl sm:text-5xl font-bold text-black bg-clip-text bg-gradient-to-r from-white to-gray-200 mb-6">
            About
            <span className="block w-24 h-1 bg-gradient-to-r from-white to-gray-200 mx-auto mt-2 rounded-full"></span>
          </h1>
          <p className="text-lg sm:text-xl text-black text-center leading-relaxed">
            Passionate MERN Stack Developer with expertise in MongoDB,
            Express.js, React, and Node.js. I build fast, scalable web
            applications and love turning ideas into real-world digital
            solutions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Aboutajay;
