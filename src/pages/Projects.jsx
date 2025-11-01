import React from 'react';

const projectsData = [
  {
    title: "Activity 3",
    description: "The third development activity showcase.",
    link: "https://ryuuujiflare.github.io/Activity3/", 
  },
  {
    title: "ITEC Jumbotron",
    description: "A landing page design exercise utilizing the Jumbotron component.",
    link: "https://ryuuujiflare.github.io/itecjumbotron/",
  },
  {
    title: "ITEC Restaurant",
    description: "A static website design for a restaurant.",
    link: "https://ryuuujiflare.github.io/itecrestaurant/",
  },
];

const ProjectCard = ({ title, description, link }) => {
  return React.createElement(
    "div",
    {
      className: "mb-6 p-4 sm:p-6 rounded-xl shadow-xl transition-transform transform hover:scale-[1.01]",
      style: {
        background: "rgba(30, 30, 30, 0.95)", 
        borderLeft: "4px solid #f39c12", 
      },
    },
    React.createElement("h2", { className: "text-xl sm:text-2xl font-bold text-white mb-2" }, title),
    React.createElement("p", { className: "text-gray-400 mb-4 text-sm sm:text-base" }, description),
    React.createElement(
      "a",
      {
        href: link,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "inline-flex items-center text-yellow-500 font-semibold hover:text-yellow-400 transition-colors text-sm sm:text-base",
      },
      "View Live Project ",
      React.createElement("span", { className: "ml-1" }, "→")
    )
  );
};

export default function Projects() {
  return React.createElement(
    "main",
    {
      className: "flex flex-col items-center min-h-screen w-full p-4 sm:p-8",
      style: {
        background: "radial-gradient(circle at center, rgba(36, 36, 36, 1) 0%, rgba(10, 10, 10, 1) 100%)",
        color: "white",
        fontFamily: "Inter, sans-serif" 
      }
    },
    
    React.createElement(
      "section",
      { className: "w-full max-w-4xl" },
      React.createElement(
        "h1",
        { className: "text-4xl sm:text-5xl font-extrabold mb-8 sm:mb-10 text-white text-center pt-4 sm:pt-8" },
        "My Portfolio Projects"
      ),
      
      projectsData.map((project, index) =>
        React.createElement(ProjectCard, { 
          key: index, 
          title: project.title, 
          description: project.description, 
          link: project.link,
          ...project
        })
      )
    ),

    React.createElement("footer", { 
        className: "mt-auto pt-10 pb-4 text-gray-500 text-sm" 
    }, "© 2025 Jan — Built with React")
  );
}
