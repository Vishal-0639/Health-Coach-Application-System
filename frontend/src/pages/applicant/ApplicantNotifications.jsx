const ApplicantNotifications = ({ notifications, onMarkAsRead }) => {
    return (
        <div className="activity-section">
            <h2>My Alerts & Logs</h2>
            {notifications.length === 0 ? (
                <p style={{ color: "#888" }}>No alerts logged in your inbox.</p>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {notifications.map((notif) => (
                        <div key={notif.id} style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "15px",
                            border: "1px solid #eee",
                            borderRadius: "10px",
                            background: notif.isRead ? "transparent" : "rgba(66, 153, 225, 0.05)"
                        }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                <span style={{ fontSize: "14px", fontWeight: notif.isRead ? "normal" : "bold" }}>{notif.message}</span>
                                <span style={{ fontSize: "12px", color: "#888" }}>{new Date(notif.createdAt).toLocaleString()}</span>
                            </div>
                            {!notif.isRead && (
                                <button className="card-btn" onClick={() => onMarkAsRead(notif.id)}>Mark Read</button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ApplicantNotifications;
