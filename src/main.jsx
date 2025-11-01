import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import './index.css'; 


const root = ReactDOM.createRoot(document.getElementById("root"));

const appStructure = React.createElement(
  React.StrictMode,
  null,
  React.createElement(App, null)
);

root.render(appStructure);