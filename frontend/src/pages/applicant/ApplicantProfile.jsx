import { useState, useEffect } from "react";
import api from "../../api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";

const ApplicantProfile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    // Profile form states
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // Password form states
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [pwdError, setPwdError] = useState("");
    const [pwdSuccess, setPwdSuccess] = useState("");

    const fetchProfile = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await api.get("/users/me");
            setProfile(res.data);
            setName(res.data.name);
            setEmail(res.data.email);
        } catch (err) {
            console.error("Failed to load profile:", err);
            setError(err.response?.data?.message || "Failed to load profile.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMsg("");
        try {
            const res = await api.put("/users/me", { name, email });
            setProfile(res.data);
            setSuccessMsg("Profile updated successfully!");
            localStorage.setItem("email", res.data.email);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update profile.");
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPwdError("");
        setPwdSuccess("");
        try {
            await api.put("/users/me/password", { currentPassword, newPassword });
            setPwdSuccess("Password changed successfully!");
            setCurrentPassword("");
            setNewPassword("");
        } catch (err) {
            setPwdError(err.response?.data?.message || "Failed to change password.");
        }
    };

    if (loading) return <Loading message="Loading profile data..." />;

    return (
        <div className="activity-section" style={{ maxWidth: "550px" }}>
            <h2>My Profile Information</h2>
            <ErrorMessage message={error} />
            {successMsg && <div className="success-message" style={{ padding: "10px", background: "rgba(72,187,120,0.1)", border: "1px solid rgba(72,187,120,0.2)", borderRadius: "8px", color: "#38a169", fontSize: "13px", marginBottom: "15px" }}>{successMsg}</div>}

            <form onSubmit={handleUpdateProfile} style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "15px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <label style={{ fontSize: "14px", fontWeight: "bold" }}>System Role:</label>
                    <input
                        type="text"
                        value={profile?.role || ""}
                        style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc", background: "#f9f9f9" }}
                        disabled
                    />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <label htmlFor="name" style={{ fontSize: "14px", fontWeight: "bold" }}>Name:</label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                        required
                    />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <label htmlFor="email" style={{ fontSize: "14px", fontWeight: "bold" }}>Email:</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                        required
                    />
                </div>
                <button type="submit" className="card-btn" style={{ background: "#111", color: "white", alignSelf: "flex-start", padding: "10px 24px" }}>
                    Update Profile
                </button>
            </form>

            <div style={{ marginTop: "30px", borderTop: "2px solid #eee", paddingTop: "20px" }}>
                <h2 style={{ fontSize: "18px", margin: "0 0 15px 0" }}>Change Password</h2>
                {pwdError && <ErrorMessage message={pwdError} />}
                {pwdSuccess && <div className="success-message" style={{ padding: "10px", background: "rgba(72,187,120,0.1)", border: "1px solid rgba(72,187,120,0.2)", borderRadius: "8px", color: "#38a169", fontSize: "13px", marginBottom: "15px" }}>{pwdSuccess}</div>}
                <form onSubmit={handleChangePassword} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label htmlFor="currentPassword" style={{ fontSize: "14px", fontWeight: "bold" }}>Current Password:</label>
                        <input
                            id="currentPassword"
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label htmlFor="newPassword" style={{ fontSize: "14px", fontWeight: "bold" }}>New Password:</label>
                        <input
                            id="newPassword"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <button type="submit" className="card-btn" style={{ background: "#111", color: "white", alignSelf: "flex-start", padding: "10px 24px" }}>
                        Change Password
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ApplicantProfile;
