import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Welcome } from "./Welcome";
import "@fontsource/noto-sans-telugu/telugu-400.css";
import "./style.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route
        path="*"
        element={
          <main>
            Page unavailable.{" "}
            <Link className="inline-block p-4 underline" to="/">
              Return home
            </Link>
          </main>
        }
      />
    </Routes>
  </BrowserRouter>,
);
