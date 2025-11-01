import React from "react";
import Hero from "../components/Hero.tsx"; 
export default function Home() {
  return React.createElement(
    "main",
    { 
        className: "flex flex-col items-center min-h-screen w-full",
        style: { 
            background: "radial-gradient(circle at center, rgba(36, 36, 36, 1) 0%, rgba(10, 10, 10, 1) 100%)", 
            color: "white" 
        }
    },
    React.createElement(Hero, null),
    
   
    React.createElement("footer", { 
        className: "mt-auto pt-10 pb-4 text-gray-500 text-sm" 
    }, "© 2025 Jan — Built with React")

  );
}
