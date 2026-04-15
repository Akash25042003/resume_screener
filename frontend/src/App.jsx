import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import JobDashboard from "./pages/Jobdasboard";
import LoginPage from "./pages/Login";
import Newpassword from "./pages/Newpassword";
import Landing from "./pages/Landing";
import Profile from "./pages/Profile";
import AllApplicants from "./pages/AllApplicants";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>

        <Route path="/" element={<Landing/>}/>
        <Route path="/dashboard" element={<Home />} />
        
        <Route path="/profile" element={<Profile />} />
        <Route path="/applicants" element={<AllApplicants />} />

        <Route path="/job/:id" element={<JobDashboard />} />

        <Route path="/login" element={<LoginPage/>}/>

        <Route path="/newpassword/:token" element={<Newpassword />} />

      </Routes>

    </BrowserRouter>
  );
}