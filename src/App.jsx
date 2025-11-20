import About from "../Components/About";
import NavBar from "../Components/NavBar";
import "./App.css";
import HomePage from "./pages/HomePage";
import Crew from "../Components/Crew";
import Tickets from "../Components/Tickets";

import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/crew" element={<Crew />} />
        <Route path="/tickets" element={<Tickets />} />
      </Routes>
    </>
  );
};

export default App;
