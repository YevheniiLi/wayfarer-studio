import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { PreferencesProvider } from "./state";
import "./style.css";
import "./editorial.css";

const container = document.getElementById("root");
if (!container) throw new Error("Root element is missing.");

createRoot(container).render(
  <StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </StrictMode>,
);
import "./studio.css";
