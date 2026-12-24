import { Gate } from "./account";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/noto-sans-telugu/telugu-400.css";
import "./style.css";
import "./academy.css";
import "./studio.css";
import "./course4.css";
import { App } from "./App";
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Gate>
      <App />
    </Gate>
  </BrowserRouter>,
);
