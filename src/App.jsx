import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Schedule from "./pages/Schedule";
import Notes from "./pages/Notes";
import Moodboard from "./pages/Moodboard";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Schedule />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/moodboard" element={<Moodboard />} />
      </Routes>
    </BrowserRouter>
  );
}
