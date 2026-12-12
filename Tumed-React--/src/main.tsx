import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import { ProyectoProvider } from "./context/ProyectoContext";

import "./index.css";
import "./tumed-ui.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ProyectoProvider>
      <App />
    </ProyectoProvider>
  </StrictMode>
);