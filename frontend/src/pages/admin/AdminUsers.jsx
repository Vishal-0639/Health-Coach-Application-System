import { useState } from "react";
import Modal from "../../components/Modal";
import PasswordInput from "../../components/PasswordInput";

const AdminUsers = ({ users = [], currentUserEmail, onCreateUser, onDeleteUser }) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("REVIEWER");
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [targetUserId, setTargetUserId] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMsg("");

        if (!name || !email || !password || !role) {
            setError("All fields are required.");
            return;
        }

        setSubmitting(true);
        try {
            await onCreateUser({ name, email, password, role });
            setSuccessMsg("Account created successfully!");
            setName("");
            setEmail("");
            setPassword("");
            setRole("REVIEWER");
        } catch (err) {
            console.error("User creation error:", err);
            setError(err.response?.data?.message || "Failed to create user account.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
            <div className="activity-section" style={{ flex: "2", minWidth: "400px" }}>
                <h2>Registered Users Registry</h2>
                {users.length === 0 ? (
                    <p style={{ color: "#888" }}>No users registered.</p>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                        <thead>
                            <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
                                <th style={{ padding: "10px" }}>ID</th>
                                <th style={{ padding: "10px" }}>Name</th>
                                <th style={{ padding: "10px" }}>Email</th>
                                <th style={{ padding: "10px" }}>Role</th>
                                <th style={{ padding: "10px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                                    <td style={{ padding: "10px" }}>#{u.id}</td>
                                    <td style={{ padding: "10px" }}>{u.name}</td>
                                    <td style={{ padding: "10px" }}>{u.email}</td>
                                    <td style={{ padding: "10px", fontWeight: "bold" }}>{u.role}</td>
                                    <td style={{ padding: "10px" }}>
                                        {u.email !== currentUserEmail ? (
                                            <button
                                                className="card-btn"
                                                style={{ background: "rgba(229,62,62,0.1)", color: "#e53e3e" }}
                                                onClick={() => {
                                                    setTargetUserId(u.id);
                                                    setShowConfirmModal(true);
                                                }}
                                            >
                                                Delete
                                            </button>
                                        ) : (
                                            <span style={{ fontSize: "12px", color: "#888" }}>Logged In (Self)</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Create Account Form */}
            <div className="activity-section" style={{ flex: "1", minWidth: "280px", height: "fit-content" }}>
                <h2>Create Staff Account</h2>
                {error && (
                    <div style={{ padding: "10px", background: "rgba(229, 62, 62, 0.1)", border: "1px solid rgba(229, 62, 62, 0.2)", borderRadius: "8px", color: "#e53e3e", fontSize: "13px", marginBottom: "15px" }}>
                        {error}
                    </div>
                )}
                {successMsg && (
                    <div style={{ padding: "10px", background: "rgba(72, 187, 120, 0.1)", border: "1px solid rgba(72, 187, 120, 0.2)", borderRadius: "8px", color: "#38a169", fontSize: "13px", marginBottom: "15px" }}>
                        {successMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <label htmlFor="name" style={{ fontSize: "13px", fontWeight: "bold" }}>Name:</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. John Doe"
                            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <label htmlFor="email" style={{ fontSize: "13px", fontWeight: "bold" }}>Email:</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e.g. reviewer@healthcoach.com"
                            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <label htmlFor="password" style={{ fontSize: "13px", fontWeight: "bold" }}>Password:</label>
                        <PasswordInput
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 6 characters"
                            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <label htmlFor="role-select" style={{ fontSize: "13px", fontWeight: "bold" }}>System Role:</label>
                        <select
                            id="role-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc", background: "white" }}
                            required
                        >
                            <option value="REVIEWER">REVIEWER</option>
                            <option value="ADMIN">ADMIN</option>
                        </select>
                    </div>
                    <button
                        type="submit"
                        className="card-btn"
                        style={{ background: "#111", color: "white", width: "100%", padding: "10px", marginTop: "10px" }}
                        disabled={submitting}
                    >
                        {submitting ? "Creating..." : "Create Account"}
                    </button>
                </form>
            </div>

            <Modal
                isOpen={showConfirmModal}
                onClose={() => {
                    setShowConfirmModal(false);
                    setTargetUserId(null);
                }}
                title="Confirm Action"
            >
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <p style={{ margin: 0, fontSize: "15px", color: "#333", lineHeight: "1.5" }}>
                        Are you sure you want to delete this user? This action is permanent and cannot be undone.
                    </p>
                    <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                        <button
                            className="card-btn"
                            style={{ background: "#ccc", color: "#111" }}
                            onClick={() => {
                                setShowConfirmModal(false);
                                setTargetUserId(null);
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            className="card-btn"
                            style={{ background: "#e53e3e", color: "white" }}
                            onClick={async () => {
                                setShowConfirmModal(false);
                                if (targetUserId) {
                                    await onDeleteUser(targetUserId);
                                }
                                setTargetUserId(null);
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AdminUsers;
