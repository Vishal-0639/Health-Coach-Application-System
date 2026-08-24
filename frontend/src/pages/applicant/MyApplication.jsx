import { useState } from "react";

const MyApplication = ({ application, reviews, documents, onSubmit }) => {
    const [expYears, setExpYears] = useState("");
    const [cycle, setCycle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ experienceYears: parseInt(expYears), applicationCycle: cycle });
    };

    return (
        <div className="activity-section">
            <h2>Application Management</h2>
            {!application ? (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", maxWidth: "400px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label htmlFor="expYears" style={{ fontWeight: "bold", fontSize: "14px" }}>Years of Experience:</label>
                        <input
                            id="expYears"
                            type="number"
                            value={expYears}
                            onChange={(e) => setExpYears(e.target.value)}
                            placeholder="e.g. 5"
                            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label htmlFor="cycle" style={{ fontWeight: "bold", fontSize: "14px" }}>Application Cycle (Year):</label>
                        <input
                            id="cycle"
                            type="text"
                            value={cycle}
                            onChange={(e) => setCycle(e.target.value)}
                            placeholder="e.g. 2026"
                            style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                            required
                        />
                    </div>
                    <button type="submit" className="card-btn" style={{ background: "#111", color: "white", padding: "12px" }}>Submit Application</button>
                </form>
            ) : (
                <div style={{ fontSize: "15px", display: "flex", flexDirection: "column", gap: "15px" }}>
                    <div><strong>Application ID:</strong> {application.id}</div>
                    <div><strong>Experience:</strong> {application.experienceYears} Years</div>
                    <div><strong>Cycle:</strong> {application.applicationCycle}</div>
                    <div><strong>Submission Date:</strong> {new Date(application.submissionDate).toLocaleString()}</div>
                    <div>
                        <strong>Status: </strong>
                        <span style={{ fontWeight: "bold", color: application.status === "APPROVED" ? "green" : application.status === "REJECTED" ? "red" : "orange" }}>
                            {application.status}
                        </span>
                    </div>

                    {/* Display supporting documents */}
                    <div style={{ marginTop: "20px" }}>
                        <h3>Supporting Documents ({documents.length})</h3>
                        {documents.length === 0 ? (
                            <p style={{ color: "#888" }}>No documents uploaded yet.</p>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                {documents.map((doc) => (
                                    <div key={doc.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px", border: "1px solid #eee", borderRadius: "8px" }}>
                                        <strong>{doc.documentName}</strong>
                                        <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#4299e1", fontSize: "14px", textDecoration: "none" }}>View Link</a>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={{ marginTop: "20px" }}>
                        <h3>Review Evaluations</h3>
                        {reviews.length === 0 ? (
                            <p style={{ color: "#888" }}>No reviews logged for this application yet.</p>
                        ) : (
                            reviews.map((rev) => (
                                <div key={rev.id} style={{ padding: "15px", border: "1px solid #eee", borderRadius: "10px", marginTop: "10px" }}>
                                    <div><strong>Decision:</strong> <span style={{ color: rev.decision === "APPROVED" ? "green" : "red", fontWeight: "bold" }}>{rev.decision}</span></div>
                                    <div style={{ margin: "5px 0" }}><strong>Notes:</strong> {rev.notes}</div>
                                    <div style={{ fontSize: "12px", color: "#888" }}>Reviewed on {new Date(rev.reviewedAt).toLocaleString()}</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyApplication;
