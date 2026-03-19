import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import JobDashboard from "./pages/Jobdasboard";
import LoginPage from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/job/:id" element={<JobDashboard />} />

        <Route path="/login" element={<LoginPage/>}/>

      </Routes>

    </BrowserRouter>
  );
}