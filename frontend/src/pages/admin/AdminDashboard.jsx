import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api";
import Sidebar from "../../components/Sidebar";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import AdminOverview from "./AdminOverview";
import AdminUsers from "./AdminUsers";
import AdminApplications from "./AdminApplications";
import AdminNotifications from "./AdminNotifications";
import AdminProfile from "./AdminProfile";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { tab } = useParams();
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email") || "Admin";

    const validTabs = ["dashboard", "users", "applications", "notifications", "profile"];
    const activeTab = tab && validTabs.includes(tab) ? tab : "dashboard";

    const handleTabChange = (tabId) => {
        navigate(`/admin/${tabId}`);
    };

    const [users, setUsers] = useState([]);
    const [applications, setApplications] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        if (!token) {
            navigate("/");
        } else if (role !== "ADMIN") {
            if (role === "APPLICANT") navigate("/applicant");
            else if (role === "REVIEWER") navigate("/reviewer");
        }
    }, [token, role, navigate]);

    useEffect(() => {
        if (token && role === "ADMIN") {
            fetchInitialData();
        }
    }, [token, role]);

    const fetchInitialData = async (showBlocker = true) => {
        if (showBlocker) setLoading(true);
        setError("");
        try {
            const usersRes = await api.get("/users");
            setUsers(usersRes.data);

            const appsRes = await api.get("/applications");
            setApplications(appsRes.data);

            const notifRes = await api.get("/notifications");
            setNotifications(notifRes.data);
        } catch (err) {
            console.error("Error loading admin data:", err);
            setError(err.response?.data?.message || "Failed to load dashboard data.");
        } finally {
            if (showBlocker) setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("email");
        navigate("/");
    };

    const handleDeleteUser = async (userId) => {
        setError("");
        setSuccessMessage("");
        try {
            await api.delete(`/users/${userId}`);
            setSuccessMessage("User deleted successfully!");
            fetchInitialData(false);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete user.");
        }
    };

    const handleCreateUser = async (userData) => {
        setError("");
        setSuccessMessage("");
        try {
            await api.post("/users", userData);
            setSuccessMessage("Account created successfully!");
            fetchInitialData(false);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to create user.");
            throw err;
        }
    };

    const handleMarkAsRead = async (notifId) => {
        setError("");
        try {
            await api.put(`/notifications/${notifId}/read`);
            fetchInitialData(false);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update notification status.");
        }
    };

    if (!token || role !== "ADMIN") return null;

    const menuItems = [
        { id: "dashboard", label: "Dashboard" },
        { id: "users", label: "Users" },
        { id: "applications", label: "Applications" },
        { id: "notifications", label: `Notifications (${notifications.filter(n => !n.isRead).length})` },
        { id: "profile", label: "Profile" }
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case "dashboard":
                return (
                    <AdminOverview
                        users={users}
                        applications={applications}
                        notifications={notifications}
                        onTabChange={handleTabChange}
                    />
                );
            case "users":
                return (
                    <AdminUsers
                        users={users}
                        currentUserEmail={email}
                        onCreateUser={handleCreateUser}
                        onDeleteUser={handleDeleteUser}
                    />
                );
            case "applications":
                return <AdminApplications applications={applications} />;
            case "notifications":
                return (
                    <AdminNotifications
                        notifications={notifications}
                        onMarkAsRead={handleMarkAsRead}
                    />
                );
            case "profile":
                return <AdminProfile email={email} />;
            default:
                return null;
        }
    };

    return (
        <div className="dashboard-container">
            <Sidebar
                logo="Health Coach"
                menuItems={menuItems}
                activeItem={activeTab}
                onItemClick={handleTabChange}
                onLogout={handleLogout}
            />

            <div className="main-content">
                <div className="dashboard-header">
                    <h1>Admin Dashboard</h1>
                    <p>Welcome back, <strong>{email}</strong></p>
                </div>

                <ErrorMessage message={error} />
                {successMessage && <div className="success-message" style={{ padding: "15px", background: "rgba(72,187,120,0.1)", border: "1px solid rgba(72,187,120,0.2)", borderRadius: "10px", color: "#38a169", fontSize: "14px", fontWeight: "500", marginBottom: "20px" }}>{successMessage}</div>}

                {loading ? <Loading message="Loading admin workspace..." /> : renderTabContent()}
            </div>
        </div>
    );
};

export default AdminDashboard;
