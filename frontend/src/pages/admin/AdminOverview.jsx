import { useState } from "react";
import StatCard from "../../components/StatCard";

const AdminOverview = ({ users = [], applications = [], notifications = [], onTabChange }) => {
    const unreadNotifications = notifications.filter(n => !n.isRead).length;

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const filteredByDateApps = applications.filter(app => {
        if (!app.submissionDate) return true;
        const appDate = new Date(app.submissionDate);
        if (startDate && appDate < new Date(startDate)) return false;
        if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            if (appDate > end) return false;
        }
        return true;
    });

    const trendsMap = {};
    applications.forEach(app => {
        if (!app.submissionDate) return;
        const date = new Date(app.submissionDate);
        const monthYear = date.toLocaleString("default", { month: "short", year: "numeric" });
        trendsMap[monthYear] = (trendsMap[monthYear] || 0) + 1;
    });

    const trendData = Object.entries(trendsMap).map(([label, count]) => ({ label, count }));
    
    trendData.sort((a, b) => new Date(a.label) - new Date(b.label));

    const maxCount = Math.max(...trendData.map(d => d.count), 1);

    return (
        <>
            <div className="cards-grid">
                <StatCard
                    title="Total Registered Users"
                    value={`${users.length} Users`}
                    description="Total user accounts registered in database."
                    btnText="Manage Users"
                    onBtnClick={() => onTabChange("users")}
                />

                <StatCard
                    title="Total Applications"
                    value={`${applications.length} Submissions`}
                    description="Coach applications received to date."
                    btnText="Manage Applications"
                    onBtnClick={() => onTabChange("applications")}
                />


                <StatCard
                    title="System Alerts"
                    value={`${unreadNotifications} New`}
                    description="System notifications requiring review."
                    btnText="View Alerts"
                    onBtnClick={() => onTabChange("notifications")}
                />
            </div>

            {/* DATE RANGE PERIOD REPORTING */}
            <div className="activity-section" style={{ marginTop: "30px" }}>
                <h2>Applications Period Report</h2>
                <div style={{ display: "flex", gap: "15px", marginBottom: "20px", alignItems: "flex-end", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "12px", fontWeight: "bold" }}>Start Date:</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc" }}
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "12px", fontWeight: "bold" }}>End Date:</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc" }}
                        />
                    </div>
                    <button
                        className="card-btn"
                        style={{ height: "35px", background: "#f0f0f0" }}
                        onClick={() => { setStartDate(""); setEndDate(""); }}
                    >
                        Clear Range
                    </button>
                </div>

                <div className="activity-list">
                    <div className="activity-item">
                        <div className="activity-details">
                            <span className="activity-text" style={{ fontWeight: "bold" }}>Applications Received in Selected Period</span>
                            <span className="activity-time" style={{ marginTop: "5px", color: "#111" }}>
                                Total: {filteredByDateApps.length} | 
                                Approved: {filteredByDateApps.filter(a => a.status === "APPROVED").length} | 
                                Rejected: {filteredByDateApps.filter(a => a.status === "REJECTED").length} | 
                                Pending: {filteredByDateApps.filter(a => a.status === "PENDING").length}
                            </span>
                        </div>
                        <span className="activity-badge">Period Summary</span>
                    </div>
                </div>
            </div>

            <div className="activity-section" style={{ marginTop: "30px", paddingBottom: "25px" }}>
                <h2>Application Trends Over Time</h2>
                {trendData.length === 0 ? (
                    <p style={{ color: "#888", fontSize: "14px" }}>No submission trends recorded yet.</p>
                ) : (
                    <div style={{
                        display: "flex",
                        gap: "20px",
                        alignItems: "flex-end",
                        height: "220px",
                        padding: "20px",
                        border: "1px solid #eee",
                        borderRadius: "12px",
                        overflowX: "auto",
                        background: "#fff",
                        marginTop: "15px"
                    }}>
                        {trendData.map((d, index) => {
                            const heightPercentage = (d.count / maxCount) * 80; // Scale to max 80% height of parent
                            return (
                                <div key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, minWidth: "60px", height: "100%", justifyContent: "flex-end" }}>
                                    <span style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "5px" }}>{d.count}</span>
                                    <div style={{
                                        width: "35px",
                                        height: `${heightPercentage}%`,
                                        background: "#111",
                                        borderRadius: "6px 6px 0 0",
                                        transition: "height 0.3s ease"
                                    }}></div>
                                    <span style={{ fontSize: "11px", color: "#666", marginTop: "8px", whiteSpace: "nowrap" }}>{d.label}</span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminOverview;
