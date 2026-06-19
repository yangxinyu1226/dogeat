import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import MapPage from "@/pages/MapPage";
import AddRestaurant from "@/pages/AddRestaurant";
import TasteCalibration from "@/pages/TasteCalibration";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/add" element={<AddRestaurant />} />
        <Route path="/calibrate" element={<TasteCalibration />} />
      </Routes>
    </Router>
  );
}
