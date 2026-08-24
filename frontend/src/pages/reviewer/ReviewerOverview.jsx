import StatCard from "../../components/StatCard";

const ReviewerOverview = ({ applications, notifications, onTabChange }) => {
    const pendingApps = applications.filter((app) => app.status === "PENDING");
    const reviewedApps = applications.filter((app) => app.status !== "PENDING");
    const unreadNotifications = notifications.filter(n => !n.isRead).length;

    return (
        <>
            <div className="cards-grid">
                <StatCard
                    title="Pending Applications"
                    value={`${pendingApps.length} Pending`}
                    description="Applications awaiting decision reviews."
                    btnText="Inspect Pending"
                    onBtnClick={() => onTabChange("applications")}
                />

                <StatCard
                    title="Applications Reviewed"
                    value={`${reviewedApps.length} Processed`}
                    description="History of completed onboarding decisions."
                    btnText="Inspect Processed"
                    onBtnClick={() => onTabChange("applications")}
                />

                <StatCard
                    title="My Alerts"
                    value={`${unreadNotifications} New`}
                    description="System triggers and event alerts."
                    btnText="Inspect Alerts"
                    onBtnClick={() => onTabChange("notifications")}
                />
            </div>

            <div className="activity-section" style={{ marginTop: "30px" }}>
                <h2>Recent Review Activity</h2>
                <div className="activity-list">
                    {applications.length === 0 ? (
                        <p style={{ color: "#888", fontSize: "14px" }}>No applications registered.</p>
                    ) : (
                        applications.slice(0, 3).map((app) => (
                            <div key={app.id} className="activity-item">
                                <div className="activity-details">
                                    <span className="activity-text">Application #{app.id} from {app.applicant?.email}</span>
                                    <span className="activity-time">Cycle: {app.applicationCycle}</span>
                                </div>
                                <span className="activity-badge" style={{ color: app.status === "APPROVED" ? "#38a169" : app.status === "REJECTED" ? "#e53e3e" : "#666" }}>
                                    {app.status}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
};

export default ReviewerOverview;
