import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./components/Home";
import Register from "./pages/auth/Register";
import ApplicantDashboard from "./pages/applicant/ApplicantDashboard";
import ReviewerDashboard from "./pages/reviewer/ReviewerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/applicant" element={<ApplicantDashboard />} />
                <Route path="/reviewer" element={<ReviewerDashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;