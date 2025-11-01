import React from "react";
import { NavLink } from "react-router-dom"; 

const links = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Project", to: "/projects" },
  { name: "Contact", to: "/contact" },
];

function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  
  const navLinksMap = ["/", "/about", "/projects", "/contact"].map((to, i) => {
    const name = ["Home", "About", "Project", "Contact"][i];
    return React.createElement(
      NavLink,
      {
        key: to,
        to: to,
        end: to === "/",
        className: "block py-2 text-gray-800 font-medium",
        onClick: () => setOpen(false),
      },
      name
    );
  });

  const svgIcon = React.createElement(
    "svg",
    { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none" },
    React.createElement("path", {
      d: "M4 7h16M4 12h16M4 17h16",
      stroke: "#111827",
      strokeWidth: "1.6",
      strokeLinecap: "round",
    })
  );

  const button = React.createElement(
    "button",
    {
      onClick: () => setOpen((v) => !v),
      "aria-label": "menu",
      className: "p-2 rounded-md bg-white/90",
    },
    svgIcon
  );

  const dropdown = open
    ? React.createElement(
        "div",
        {
          className:
            "absolute left-4 right-4 top-[64px] bg-white/95 rounded-lg p-4 shadow-lg md:hidden animate-fade-up",
        },
        navLinksMap
      )
    : null;

  return React.createElement(React.Fragment, null, button, dropdown);
}

export default function Navbar() {
  
  const navLinkItems = links.map((l) =>
    React.createElement(
      NavLink,
      {
        key: l.to,
        to: l.to,
        end: l.to === "/",
        style: { marginRight: "2rem" }, 
        className: ({ isActive }) =>
          `text-white text-lg font-medium transition-transform duration-200 transform hover:scale-105 ${
            isActive ? "underline underline-offset-8 decoration-2" : "opacity-95"
          }`,
      },
      l.name
    )
  );

  const logoElement = React.createElement(
    NavLink,
    { 
      to: "/", 
      style: { marginLeft: "2rem" } 
    },
    React.createElement(
        "img", 
        {
          src: "/Logo.jpg", 
          alt: "My Portfolio Logo",
          style: {
            width: "3rem", 
            height: "3rem", 
            borderRadius: "50%", 
            objectFit: "cover", 
          } 
        }
    ),
  );

  const navContent = React.createElement(
    "nav",
    {
      className: "relative",
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", 
        padding: "1rem 2rem", 
        background: "linear-gradient(90deg, var(--nav-gradient-from), var(--nav-gradient-to))",
        boxShadow: "0 6px 18px rgba(16,24,40,0.06)",
      },
    },
    
    logoElement,

    React.createElement(
      "div", 
      { className: "hidden md:flex items-center gap-8" }, 
      navLinkItems 
    ),

    React.createElement(
      "div",
      { className: "md:hidden" },
      React.createElement(MobileMenu)
    )
  );

  return React.createElement(
    "header",
    { className: "w-full sticky top-0 z-30" },
    navContent
  );
}