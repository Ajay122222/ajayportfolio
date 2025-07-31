// import Layout from "../Compnents/Layout";
// import React from "react";

// const skillImages = [
//   "/static/html.png",
//   "/static/javascript.jpeg",
//   "/static/bootstrap.png",
//   "/static/css.png",
//   "/static/tailwind.jpeg",
//   "/static/mongodb.png",
//   "/static/react.png",
//   "/static/node.png",
//   "/static/express.png",
//   "/static/typescript.jpeg",
//   "/static/git hub.png",
//   "/static/vercel.png",
//   "/static/aws.png",
//   "/static/netlify.png",
//   "/static/sql.png",

// ];

// const Skills = () => {
//   return (
//     <Layout>
//       <div className="p-5">
//         <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
//           My Skills
//         </h2>

//         <div className="grid grid-cols-2 sm:grid-cols-10 md:grid-cols-6 lg:grid-cols-6 gap-10  ">
//           {skillImages.map((src, index) => (
//             <div
//               key={index}
//               className="flex justify-center items-center bg-white rounded-lg shadow-md p-6 hover:scale-105 transition-transform"
//             >
//               <img
//                 src={src}
//                 alt={`skill-${index}`}
//                 className="w-35 h-25 object-contain md:w-24 sm:w-16 "
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Skills;





import Layout from "../Compnents/Layout";
import React from "react";

const skillImages = [
  "/static/html.png",
  "/static/javascript.jpeg",
  "/static/bootstrap.png",
  "/static/css.png",
  "/static/tailwind.jpeg",
  "/static/mongodb.png",
  "/static/react.png",
  "/static/node.png",
  "/static/express.png",
  "/static/typescript.jpeg",
  "/static/git hub.png",
  "/static/vercel.png",
  "/static/aws.png",
  "/static/netlify.png",
  "/static/sql.png",
];

const Skills = () => {
  return (
    <Layout>
      <div className="p-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 mb-10 relative">
          My Skills
          <span className="block w-24 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto mt-2 rounded-full"></span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skillImages.map((src, index) => (
            <div
              key={index}
              className="flex justify-center items-center bg-white rounded-xl shadow-lg p-4 hover:scale-105 hover:shadow-xl transition-transform duration-300"
            >
              <img
                src={src}
                alt={`skill-${index}`}
                className="w-20 h-20 object-contain rounded-md"
              />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Skills;
