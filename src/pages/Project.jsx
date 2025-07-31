// import Layout from "../Compnents/Layout";
// import React from "react";

// const Project = () => {
//   return (
//     <Layout>
//       <div className="flex justify-evenly border-white p-5 m-0.5 flex-col">
//         <div className="font-bold text-4xl text-center mb-2">
//           {/* crud opration */}
//           CRUD Application
//         </div>
//         <div className=" p-4 flex flex-col gap-2  ">
//           <div>
//             <p className=" text-2xl text-green-600 font-bold">Description</p>
//           </div>
//           <div className="flex gap-4 ">
//             <div className="border-2 p-2 flex-1 rounded-3xl bg-amber-200">
//               <p className="text-2xl font-bold">Tech:-</p>
//               <div>
//                 <div>HTML</div>
//                 <div>Tailwind</div>
//                 <div>JavaScript</div>
//                 <div>React Js</div>
//                 <div>Node js</div>
//                 <div>Mongo Db</div>
//               </div>
//             </div>
//             <div className="border-2 p-2 flex-1 rounded-3xl bg-amber-200">
//               <p className="text-2xl font-bold ">Feature:-</p>
//               <div>
//                 <div>* Customer Profiles (CRUD operations)</div>
//                 <div>
//                   * Authentication & Authorization (JWT, role-based access)
//                 </div>
//                 <div>
//                   * Search & Filter Customers(by name, email, status, etc.){" "}
//                 </div>
//                 <di>
//                   *Dashboard & Analytics (customer stats, recent activities)
//                 </di>
//                 <div> * Email Notifications (optional)User </div>
//                 <div> *Management (admin,employees)</div>
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* crud opration is end */}

//         {/* Eccomerce Project is start */}
//         <div className="font-bold text-4xl text-center mb-2">Eccomerce</div>
//         <div className="border-none p-4 flex flex-col gap-4">
//           <div>
//             <p className="font-bold text-2xl text-green-600">Description</p>
//           </div>
//           <div className="flex gap-4">
//             <div className="rounded-3xl p-2 flex-1 bg-amber-200 border-2">
//               <p className="font-bold text-2xl">Tech</p>

//               <div className="flex">
//                 {/* First Column */}
//                 <div className="flex flex-col flex-1 gap-2">
//                   <div>HTML</div>
//                   <div>Tailwind</div>
//                   <div>JavaScript</div>
//                   <div>React Js</div>
//                   <div>Node js</div>
//                 </div>
//                 {/* Second Column */}
//                 <div className="flex flex-col flex-1 gap-2">
//                   <div>Mongo Db</div>
//                   <div>Express Js</div>
//                   <div>TypeScript</div>
//                   <div>Redux-Toolkit</div>
//                   <div>JWT Authentication</div>
//                 </div>
//               </div>
//             </div>
//             <div className=" p-2 flex-1 border-2 bg-amber-200 rounded-3xl">
//               <p className="font-bold text-2xl">Feature</p>
//               <div>
//                 <div>
//                   * Developed and Design Ecommerce Website on Mern Stack
//                   technology Where Everything Mange Dynamically.{" "}
//                 </div>
//                 <div>
//                   * In this Project using MongoDB, React Js, Express JS, Nodejs,
//                   Bootstrap and also Maintain our code on MVC Patter Based
//                   architecture.
//                 </div>
//                 <div>
//                   * Some Content of Website Like Login ,Signup, Admin Dashboard,
//                   User Dashboard, JWT Authentication, Hashing Password, Product
//                   Management, API etc.
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* eccomerce is end */}

//         {/* Doctor oppint Appliaction */}
//         <div className="font-bold text-4xl text-center mb-2">
//           Doctor Oppointment App
//         </div>
//         <div className="border-none p-4 flex flex-col gap-4">
//           <div>
//             <p className="font-bold text-2xl text-green-600">Description</p>
//           </div>
//           <div className="flex gap-4">
//             {/* <div className="border-2 p-2 flex-1">
//               <p className="font-bold text-2xl">Tech</p>
              
//             </div> */}
//             <div className="rounded-3xl p-2 flex-1 bg-amber-200 border-2">
//               <p className="font-bold text-2xl">Tech</p>

//               <div className="flex">
//                 {/* First Column */}
//                 <div className="flex flex-col flex-1 gap-2">
//                   <div>HTML</div>
//                   <div>Tailwind</div>
//                   <div>JavaScript</div>
//                   <div>React Js</div>
//                   <div>Node js</div>
//                 </div>
//                 {/* Second Column */}
//                 <div className="flex flex-col flex-1 gap-2">
//                   <div>Mongo Db</div>
//                   <div>Express Js</div>
//                   <div>TypeScript</div>
//                   <div>Redux-Toolkit</div>
//                   <div>JWT Authentication</div>
//                 </div>
//               </div>
//             </div>
//             <div className="border-2 p-2 flex-1 bg-amber-200 rounded-3xl">
//               <div>
//                 <div className="font-bold text-2xl">Feature:-</div>
//                 <div> * User Authentication & Authorization</div>
//                 <div>* User Profile Management</div>
//                 <div>* Doctor Listings & Filters</div>
//                 <div>* Appointment Booking</div>
//                 <div>* Appointment Management</div>
//                 <div>* Doctor Dashboard</div>
//                 <div>* Admin Panel</div>
//                 <div>* Email & SMS Notifications</div>
//                 <div>* Payments Integration</div>
//                 <div>* Search & Filters</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Project;






import React from "react";
import Layout from "../Compnents/Layout";

const projects = [
  {
    title: "CRUD Application",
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

const Project = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 space-y-16">
        <h1 className="text-center text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 mb-12">
          My Projects
          <span className="block w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto mt-3 rounded-full"></span>
        </h1>

        {projects.map((project, idx) => (
          <div
            key={idx}
            className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl shadow-xl p-8 hover:scale-[1.02] transition-transform duration-300"
          >
            <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-6">
              {project.title}
            </h2>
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
    </Layout>
  );
};

export default Project;
