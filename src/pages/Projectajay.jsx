import React from "react";
import Layout from "../Compnents/Layout";

const projects = [
  {
    title: "CRUD Application",
    link: "#", // 🔗 यहाँ बाद में असली live link दे सकते हो
    tech: ["HTML", "Tailwind", "JavaScript", "React Js", "Node js", "Mongo Db"],
    features: [
      "Customer Profiles (CRUD operations)",
      "Authentication & Authorization (JWT, role-based access)",
      "Search & Filter Customers (by name, email, status, etc.)",
      "Dashboard & Analytics (customer stats, recent activities)",
      "Email Notifications (optional)",
      "User Management (admin, employees)",
    ],
  },
  {
    title: "Ecommerce",
    link: "#",
    tech: [
      "HTML",
      "Tailwind",
      "JavaScript",
      "React Js",
      "Node js",
      "Mongo Db",
      "Express Js",
      "TypeScript",
      "Redux-Toolkit",
      "JWT Authentication",
    ],
    features: [
      "Developed and designed Ecommerce Website with dynamic management",
      "Used MongoDB, React Js, Express JS, Nodejs, Bootstrap with MVC architecture",
      "Modules like Login, Signup, Admin Dashboard, User Dashboard, JWT Authentication, Hashing Password, Product Management, API etc.",
    ],
  },
  {
    title: "Doctor Appointment App",
    link: "#",
    tech: [
      "HTML",
      "Tailwind",
      "JavaScript",
      "React Js",
      "Node js",
      "Mongo Db",
      "Express Js",
      "TypeScript",
      "Redux-Toolkit",
      "JWT Authentication",
    ],
    features: [
      "User Authentication & Authorization",
      "User Profile Management",
      "Doctor Listings & Filters",
      "Appointment Booking & Management",
      "Doctor Dashboard & Admin Panel",
      "Email & SMS Notifications",
      "Payments Integration",
      "Advanced Search & Filters",
    ],
  },
];

const Projectajay = () => {
  return (
    
        <div>
      <div className="max-w-7xl mx-auto p-6 space-y-16">
        <h1 className="text-center text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-12">
          My Projects
          <span className="block w-32 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto mt-3 rounded-full"></span>
        </h1>

        {projects.map((project, idx) => (
          <div
            key={idx}
            className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl shadow-xl p-8 hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="flex justify-center items-center gap-4 mb-6">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                {project.title}
              </h2>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-medium hover:scale-105 transition-transform"
              >
                🔗 View Live
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-amber-200/70 backdrop-blur-md rounded-2xl p-6 shadow-md">
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Tech Stack</h3>
                <div className="grid grid-cols-2 gap-2 text-gray-700 font-medium">
                  {project.tech.map((tech, index) => (
                    <div key={index}>• {tech}</div>
                  ))}
                </div>
              </div>
              <div className="bg-amber-200/70 backdrop-blur-md rounded-2xl p-6 shadow-md">
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Features</h3>
                <div className="space-y-2 text-gray-700 font-medium">
                  {project.features.map((feature, index) => (
                    <div key={index}>• {feature}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    
  );
};

export default Projectajay;
