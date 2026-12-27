import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import "./styles/nav.css";
import "./styles/footer.css";
import "./styles/hello.css";
import "./styles/responsive.css";
import "./styles/skills.css";
import "./styles/experience.css";
import "./styles/blogs.css";
import Routes from "./routes.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Routes />
  </StrictMode>,
);
