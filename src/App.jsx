import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Homepage from "./pages/home";
import Aboutpage from "./pages/About";

function App() {
  const location = useLocation();
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
      </Route>
    </Routes>
  );
}

export default App;
