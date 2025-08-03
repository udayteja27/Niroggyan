import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { AppointmentProvider } from "./context/AppointmentContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <AppointmentProvider>
  <React.StrictMode>
    <App />
  </React.StrictMode>
  </AppointmentProvider>
);
