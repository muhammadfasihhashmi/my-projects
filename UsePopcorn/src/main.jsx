import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// import RatingStars from "./components/RatingStars.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

{
  /* <RatingStars size={48} color={"gold"} starsAmount={10} /> */
}
