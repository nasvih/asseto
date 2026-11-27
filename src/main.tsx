import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;
// Routes are prerendered at build time; hydrate when markup is present (dev has none).
if (container.hasChildNodes()) hydrateRoot(container, <App />);
else createRoot(container).render(<App />);
