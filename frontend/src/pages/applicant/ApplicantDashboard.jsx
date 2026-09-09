import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api";
import Sidebar from "../../components/Sidebar";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import ApplicantOverview from "./ApplicantOverview";
import MyApplication from "./MyApplication";
import ApplicantDocuments from "./ApplicantDocuments";
import ApplicantNotifications from "./ApplicantNotifications";
import ApplicantProfile from "./ApplicantProfile";

const ApplicantDashboard = () => {
    const navigate = useNavigate();
    const { tab } = useParams();
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email") || "User";

    const validTabs = ["dashboard", "application", "documents", "notifications", "profile"];
    const activeTab = tab && validTabs.includes(tab) ? tab : "dashboard";

    const handleTabChange = (tabId) => {
        navigate(`/applicant/${tabId}`);
    };

    const [application, setApplication] = useState(null);
    const [applications, setApplications] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        if (!token) {
            navigate("/");
        } else if (role !== "APPLICANT") {
            if (role === "REVIEWER") navigate("/reviewer");
            else if (role === "ADMIN") navigate("/admin");
        }
    }, [token, role, navigate]);

    useEffect(() => {
        if (token && role === "APPLICANT") {
            fetchInitialData();
        }
    }, [token, role]);

    const fetchInitialData = async (showBlocker = true) => {
        if (showBlocker) setLoading(true);
        setError("");
        try {
            const appRes = await api.get("/applications/my");
            setApplications(appRes.data);
            if (appRes.data && appRes.data.length > 0) {
                const userApp = appRes.data[0];
                setApplication(userApp);

                const docRes = await api.get(`/documents/application/${userApp.id}`);
                setDocuments(docRes.data);

                const reviewRes = await api.get(`/reviews/application/${userApp.id}`);
                setReviews(reviewRes.data);
            } else {
                setApplication(null);
                setDocuments([]);
                setReviews([]);
            }

            const notifRes = await api.get("/notifications");
            setNotifications(notifRes.data);

        } catch (err) {
            console.error("Error loading dashboard data:", err);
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

    const handleApplicationSubmit = async (appData) => {
        setError("");
        setSuccessMessage("");
        try {
            const response = await api.post("/applications", appData);
            setApplication(response.data);
            setSuccessMessage("Application submitted successfully!");
            fetchInitialData(false);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to submit application.");
        }
    };

    const handleDocumentUpload = async (selectedAppId, docData) => {
        setError("");
        setSuccessMessage("");
        try {
            await api.post(`/documents/application/${selectedAppId}`, docData);
            setSuccessMessage("Document uploaded successfully!");
            fetchInitialData(false);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to upload document.");
            throw err;
        }
    };

    const handleDeleteDocument = async (docId) => {
        setError("");
        setSuccessMessage("");
        try {
            await api.delete(`/documents/${docId}`);
            setSuccessMessage("Document deleted successfully!");
            fetchInitialData(false);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete document.");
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

    if (!token || role !== "APPLICANT") return null;

    const menuItems = [
        { id: "dashboard", label: "Dashboard" },
        { id: "application", label: "My Application" },
        { id: "documents", label: "Documents" },
        { id: "notifications", label: `Notifications (${notifications.filter(n => !n.isRead).length})` },
        { id: "profile", label: "Profile" }
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case "dashboard":
                return (
                    <ApplicantOverview
                        application={application}
                        documents={documents}
                        notifications={notifications}
                        onTabChange={handleTabChange}
                    />
                );
            case "application":
                return (
                    <MyApplication
                        application={application}
                        reviews={reviews}
                        documents={documents}
                        onSubmit={handleApplicationSubmit}
                    />
                );
            case "documents":
                return (
                    <ApplicantDocuments
                        applications={applications}
                        onUpload={handleDocumentUpload}
                        onDelete={handleDeleteDocument}
                    />
                );
            case "notifications":
                return (
                    <ApplicantNotifications
                        notifications={notifications}
                        onMarkAsRead={handleMarkAsRead}
                    />
                );
            case "profile":
                return <ApplicantProfile email={email} />;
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
                    <h1>Applicant Dashboard</h1>
                    <p>Welcome back, <strong>{email}</strong></p>
                </div>

                <ErrorMessage message={error} />
                {successMessage && <div className="success-message" style={{ padding: "15px", background: "rgba(72,187,120,0.1)", border: "1px solid rgba(72,187,120,0.2)", borderRadius: "10px", color: "#38a169", fontSize: "14px", fontWeight: "500", marginBottom: "20px" }}>{successMessage}</div>}

                {loading ? <Loading message="Loading applicant workspace..." /> : renderTabContent()}
            </div>
        </div>
    );
};

export default ApplicantDashboard;