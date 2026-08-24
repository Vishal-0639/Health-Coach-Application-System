import StatCard from "../../components/StatCard";

const ApplicantOverview = ({ application, documents, notifications, onTabChange }) => {
    const unreadNotifications = notifications.filter(n => !n.isRead).length;

    const recentDocuments = documents.slice(-3).reverse();

    return (
        <>
            <div className="cards-grid">
                <StatCard
                    title="Application Status"
                    value={application ? application.status : "Not Submitted"}
                    description={
                        application
                            ? `Submitted on ${new Date(application.submissionDate).toLocaleDateString()}`
                            : "Create an application to start the review process."
                    }
                    btnText={application ? "View Details" : "Apply Now"}
                    onBtnClick={() => onTabChange("application")}
                />

                <StatCard
                    title="Documents Attached"
                    value={`${documents.length} Files`}
                    description="Supporting certifications and verification files."
                    btnText="Manage Documents"
                    onBtnClick={() => onTabChange("documents")}
                />

                <StatCard
                    title="Notifications"
                    value={`${unreadNotifications} New`}
                    description="Unread updates from review operations."
                    btnText="View Alerts"
                    onBtnClick={() => onTabChange("notifications")}
                />
            </div>

            <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", marginTop: "30px" }}>
                <div className="activity-section" style={{ flex: 1, minWidth: "300px" }}>
                    <h2>Recent Documents</h2>
                    {documents.length === 0 ? (
                        <p style={{ color: "#888", fontSize: "14px" }}>No documents uploaded yet.</p>
                    ) : (
                        <div className="activity-list">
                            {recentDocuments.map((doc) => (
                                <div key={doc.id} className="activity-item">
                                    <div className="activity-details">
                                        <span className="activity-text">{doc.documentName}</span>
                                    </div>
                                    <a
                                        href={doc.fileUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="activity-badge"
                                        style={{ color: "#4299e1", textDecoration: "none", background: "rgba(66, 153, 225, 0.1)" }}
                                    >
                                        View Document
                                    </a>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="activity-section" style={{ flex: 1, minWidth: "300px" }}>
                    <h2>Recent System Activity</h2>
                    <div className="activity-list">
                        {notifications.length === 0 ? (
                            <p style={{ color: "#888", fontSize: "14px" }}>No recent activity logged.</p>
                        ) : (
                            notifications.slice(0, 3).map((notif) => (
                                <div key={notif.id} className="activity-item">
                                    <div className="activity-details">
                                        <span className="activity-text">{notif.message}</span>
                                        <span className="activity-time">{new Date(notif.createdAt).toLocaleString()}</span>
                                    </div>
                                    <span className="activity-badge">{notif.isRead ? "Read" : "New"}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ApplicantOverview;
