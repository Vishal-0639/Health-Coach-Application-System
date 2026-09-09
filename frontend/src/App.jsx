import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import LandingPage from "./pages/landing/LandingPage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ApplicantDashboard from "./pages/applicant/ApplicantDashboard";
import ReviewerDashboard from "./pages/reviewer/ReviewerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Applicant Routes */}
                <Route path="/applicant" element={<ApplicantDashboard />} />
                <Route path="/applicant/:tab" element={<ApplicantDashboard />} />
                
                {/* Reviewer Routes */}
                <Route path="/reviewer" element={<ReviewerDashboard />} />
                <Route path="/reviewer/:tab" element={<ReviewerDashboard />} />
                
                {/* Admin Routes */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/:tab" element={<AdminDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;