import { useState } from "react";
import api from "../../api";
import Modal from "../../components/Modal";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";

const ReviewerApplications = ({ applications = [], onReviewSubmit }) => {
    const [selectedApp, setSelectedApp] = useState(null);
    const [docs, setDocs] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [loadingDetails, setLoadingDetails] = useState(false);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const [decision, setDecision] = useState("");
    const [notes, setNotes] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const handleInspect = async (app) => {
        setSelectedApp(app);
        setDocs([]);
        setReviews([]);
        setError("");
        setSuccessMsg("");
        setDecision("");
        setNotes("");
        setLoadingDetails(true);

        try {
            const appRes = await api.get(`/applications/${app.id}`);
            setSelectedApp(appRes.data);

            const docsRes = await api.get(`/documents/application/${app.id}`);
            setDocs(docsRes.data);

            const reviewsRes = await api.get(`/reviews/application/${app.id}`);
            setReviews(reviewsRes.data);

            if (onReviewSubmit) {
                onReviewSubmit(false);
            }
        } catch (err) {
            console.error("Error loading application details:", err);
            setError("Failed to retrieve documents or previous review logs.");
        } finally {
            setLoadingDetails(false);
        }
    };

    const handleReviewFormSubmit = async (e) => {
        e.preventDefault();
        if (!decision || !notes) {
            setError("Both decision and notes are required.");
            return;
        }

        setSubmitting(true);
        setError("");
        setSuccessMsg("");

        try {
            await api.post(`/reviews/application/${selectedApp.id}`, {
                decision,
                notes
            });
            setSuccessMsg("Review submitted and application status updated successfully!");
            setDecision("");
            setNotes("");
            
            onReviewSubmit(false);

            const reviewsRes = await api.get(`/reviews/application/${selectedApp.id}`);
            setReviews(reviewsRes.data);
            
            const appRes = await api.get(`/applications/${selectedApp.id}`);
            setSelectedApp(appRes.data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to submit application review.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleViewFile = async (docId) => {
        try {
            const response = await api.get(`/documents/${docId}/view`, {
                responseType: "blob"
            });
            const blob = new Blob([response.data], { type: response.headers["content-type"] });
            const blobUrl = URL.createObjectURL(blob);
            window.open(blobUrl, "_blank");
        } catch (err) {
            console.error("Error viewing file:", err);
            alert("Failed to load document view. Please ensure you are authorized.");
        }
    };

    const filteredApps = applications.filter((app) => {
        const applicantName = app.applicant?.name?.toLowerCase() || "";
        const applicantEmail = app.applicant?.email?.toLowerCase() || "";
        const matchesSearch = applicantName.includes(searchTerm.toLowerCase()) || 
                              applicantEmail.includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "ALL" || app.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="activity-section">
            <h2>Applications Onboarding Log</h2>

            <div style={{ display: "flex", gap: "15px", marginBottom: "20px", flexWrap: "wrap" }}>
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc", flex: "1", minWidth: "200px" }}
                />
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc", background: "white", width: "180px" }}
                >
                    <option value="ALL">All Statuses</option>
                    <option value="PENDING">PENDING</option>
                    <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                    <option value="APPROVED">APPROVED</option>
                    <option value="REJECTED">REJECTED</option>
                </select>
            </div>

            {filteredApps.length === 0 ? (
                <p style={{ color: "#888" }}>No applications match the search/filter criteria.</p>
            ) : (
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                    <thead>
                        <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
                            <th style={{ padding: "10px" }}>ID</th>
                            <th style={{ padding: "10px" }}>Applicant</th>
                            <th style={{ padding: "10px" }}>Experience</th>
                            <th style={{ padding: "10px" }}>Cycle</th>
                            <th style={{ padding: "10px" }}>Status</th>
                            <th style={{ padding: "10px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredApps.map((app) => (
                            <tr key={app.id} style={{ borderBottom: "1px solid #f9f9f9" }}>
                                <td style={{ padding: "10px" }}>#{app.id}</td>
                                <td style={{ padding: "10px" }}>{app.applicant?.name} ({app.applicant?.email})</td>
                                <td style={{ padding: "10px" }}>{app.experienceYears} Years</td>
                                <td style={{ padding: "10px" }}>{app.applicationCycle}</td>
                                <td style={{ padding: "10px", fontWeight: "bold", color: app.status === "APPROVED" ? "green" : app.status === "REJECTED" ? "red" : "orange" }}>
                                    {app.status}
                                </td>
                                <td style={{ padding: "10px" }}>
                                    <button className="card-btn" onClick={() => handleInspect(app)}>Inspect</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <Modal
                isOpen={!!selectedApp}
                onClose={() => setSelectedApp(null)}
                title={selectedApp ? `Inspect Application #${selectedApp.id}` : ""}
            >
                {selectedApp && (
                    <div>
                        <ErrorMessage message={error} />
                        {successMsg && <div className="success-message" style={{ padding: "10px", background: "rgba(72,187,120,0.1)", border: "1px solid rgba(72,187,120,0.2)", borderRadius: "8px", color: "#38a169", fontSize: "13px", fontWeight: "500", marginBottom: "15px" }}>{successMsg}</div>}

                        {loadingDetails ? (
                            <Loading message="Loading application details..." />
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                                
                                <div style={{ background: "#f7fafc", padding: "15px", borderRadius: "10px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "14px" }}>
                                    <div><strong>Name:</strong> {selectedApp.applicant?.name}</div>
                                    <div><strong>Email:</strong> {selectedApp.applicant?.email}</div>
                                    <div><strong>Experience:</strong> {selectedApp.experienceYears} Years</div>
                                    <div><strong>Cycle:</strong> {selectedApp.applicationCycle}</div>
                                    <div><strong>Submission Date:</strong> {new Date(selectedApp.submissionDate).toLocaleDateString()}</div>
                                    <div><strong>Current Status:</strong> <span style={{ fontWeight: "bold", color: selectedApp.status === "APPROVED" ? "green" : selectedApp.status === "REJECTED" ? "red" : "orange" }}>{selectedApp.status}</span></div>
                                </div>

                                <div>
                                    <h3 style={{ fontSize: "16px", margin: "0 0 10px 0" }}>Supporting Documents</h3>
                                    {docs.length === 0 ? (
                                        <p style={{ color: "#888", fontSize: "13px", margin: 0 }}>No documents uploaded.</p>
                                    ) : (
                                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                            {docs.map((doc) => (
                                                <div key={doc.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", border: "1px solid #eee", borderRadius: "8px", fontSize: "13px" }}>
                                                    <span>{doc.documentName}</span>
                                                    <button 
                                                        className="card-btn" 
                                                        style={{ background: "rgba(66,153,225,0.1)", color: "#3182ce", padding: "6px 12px", fontSize: "12px" }}
                                                        onClick={() => handleViewFile(doc.id)}
                                                    >
                                                        View Document
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <h3 style={{ fontSize: "16px", margin: "0 0 10px 0" }}>Evaluation History</h3>
                                    {reviews.length === 0 ? (
                                        <p style={{ color: "#888", fontSize: "13px", margin: 0 }}>No review entries registered.</p>
                                    ) : (
                                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                            {reviews.map((rev) => (
                                                <div key={rev.id} style={{ padding: "10px", border: "1px solid #eee", borderRadius: "8px", fontSize: "13px" }}>
                                                    <div>Decision: <strong style={{ color: rev.decision === "APPROVED" ? "green" : "red" }}>{rev.decision}</strong></div>
                                                    <div style={{ marginTop: "4px" }}>Notes: {rev.notes}</div>
                                                    <div style={{ fontSize: "11px", color: "#888", marginTop: "4px" }}>Date: {new Date(rev.reviewedAt).toLocaleString()}</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {(selectedApp.status === "PENDING" || selectedApp.status === "UNDER_REVIEW") && (
                                    <form onSubmit={handleReviewFormSubmit} style={{ borderTop: "2px solid #eee", paddingTop: "15px", display: "flex", flexDirection: "column", gap: "15px" }}>
                                        <h3 style={{ fontSize: "16px", margin: 0 }}>Submit Decision Review</h3>
                                        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                                            <label htmlFor="decision" style={{ fontWeight: "bold", fontSize: "13px" }}>Decision:</label>
                                            <select
                                                id="decision"
                                                value={decision}
                                                onChange={(e) => setDecision(e.target.value)}
                                                style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                                                required
                                            >
                                                <option value="">Select a decision</option>
                                                <option value="APPROVED">APPROVE</option>
                                                <option value="REJECTED">REJECT</option>
                                            </select>
                                        </div>
                                        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                                            <label htmlFor="notes" style={{ fontWeight: "bold", fontSize: "13px" }}>Review Notes (Required for rejection):</label>
                                            <textarea
                                                id="notes"
                                                value={notes}
                                                onChange={(e) => setNotes(e.target.value)}
                                                placeholder="Provide detailed evaluation notes..."
                                                rows="3"
                                                style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc", resize: "none" }}
                                                required
                                            />
                                        </div>
                                        <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                                            <button
                                                type="button"
                                                className="card-btn"
                                                style={{ background: "#f0f0f0" }}
                                                onClick={() => setSelectedApp(null)}
                                            >
                                                Close
                                            </button>
                                            <button
                                                type="submit"
                                                className="card-btn"
                                                style={{ background: "#111", color: "white" }}
                                                disabled={submitting}
                                            >
                                                {submitting ? "Submitting..." : "Submit Review"}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ReviewerApplications;
