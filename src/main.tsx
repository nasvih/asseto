import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Pages are prerendered at build time for crawlers; the client renders fresh on top.
createRoot(document.getElementById("root")!).render(<App />);
