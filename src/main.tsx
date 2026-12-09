import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Background from "./layouts/Background.tsx";
import { BrowserRouter } from "react-router";
import FAB from "./layouts/FAB.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Background>
        <App />
        <FAB />
      </Background>
    </BrowserRouter>
  </StrictMode>,
);
