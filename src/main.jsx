import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // main app component with routing
import "./index.css"; // global styles Tailwind CSS
import "react-widgets/styles.css"; // styles for dropdown widgets

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode> 
    <App /> {/* renders the entire application */}
  </React.StrictMode>
);