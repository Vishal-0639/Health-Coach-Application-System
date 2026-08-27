import { useState, useEffect, useCallback } from "react";
import api from "../../api";

const ApplicantDocuments = ({ applications = [], onUpload, onDelete }) => {
    const [selectedAppId, setSelectedAppId] = useState("");
    const [documents, setDocuments] = useState([]);
    const [docName, setDocName] = useState("");
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [loadingDocs, setLoadingDocs] = useState(false);
    const [uploading, setUploading] = useState(false);

    const fetchDocuments = useCallback(async (appId) => {
        if (!appId) {
            setDocuments([]);
            return;
        }
        setLoadingDocs(true);
        setError("");
        try {
            const res = await api.get(`/documents/application/${appId}`);
            setDocuments(res.data);
        } catch (err) {
            console.error("Failed to load documents:", err);
            setError(err.response?.data?.message || "Failed to retrieve documents for this application.");
        } finally {
            setLoadingDocs(false);
        }
    }, []);

    useEffect(() => {
        if (applications.length > 0 && !selectedAppId) {
            setSelectedAppId(applications[0].id.toString());
        }
    }, [applications, selectedAppId]);

    useEffect(() => {
        if (selectedAppId) {
            fetchDocuments(selectedAppId);
        } else {
            setDocuments([]);
        }
    }, [selectedAppId, fetchDocuments]);

    const handleFileChange = (e) => {
        setError("");
        setSuccessMsg("");
        const selectedFile = e.target.files[0];
        if (!selectedFile) {
            setFile(null);
            return;
        }

        // Validate file type
        const allowedTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];
        if (!allowedTypes.includes(selectedFile.type)) {
            setError("Only PDF, JPG, JPEG, and PNG files are allowed.");
            setFile(null);
            e.target.value = null; 
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("File size must not exceed 5 MB.");
            setFile(null);
            e.target.value = null;
            return;
        }

        setFile(selectedFile);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMsg("");

        if (!selectedAppId) {
            setError("Please select an application.");
            return;
        }
        if (!docName) {
            setError("Document name is required.");
            return;
        }
        if (!file) {
            setError("Please select a file to upload.");
            return;
        }

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("documentName", docName);

            await onUpload(selectedAppId, formData);

            setSuccessMsg("Document uploaded successfully.");
            
            setDocName("");
            setFile(null);
            const fileInput = document.getElementById("file-upload");
            if (fileInput) fileInput.value = null;

            fetchDocuments(selectedAppId);
        } catch (err) {
            console.error("Document upload error:", err);
            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else if (err.response?.data) {
                setError(String(err.response.data));
            } else {
                setError("Failed to upload document. Please try again.");
            }
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (docId) => {
        setError("");
        setSuccessMsg("");
        try {
            await onDelete(docId);
            setSuccessMsg("Document deleted successfully.");
            fetchDocuments(selectedAppId);
        } catch (err) {
            console.error("Document deletion error:", err);
            setError(err.response?.data?.message || "Failed to delete document.");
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

    return (
        <div className="activity-section">
            <h2>Required Support Documents</h2>
            {applications.length === 0 ? (
                <p style={{ color: "#666" }}>Please submit an Application first before uploading documents.</p>
            ) : (
                <>
                    {error && (
                        <div style={{ padding: "10px", background: "rgba(229, 62, 62, 0.1)", border: "1px solid rgba(229, 62, 62, 0.2)", borderRadius: "8px", color: "#e53e3e", fontSize: "14px", marginBottom: "15px" }}>
                            {error}
                        </div>
                    )}
                    {successMsg && (
                        <div style={{ padding: "10px", background: "rgba(72, 187, 120, 0.1)", border: "1px solid rgba(72, 187, 120, 0.2)", borderRadius: "8px", color: "#38a169", fontSize: "14px", marginBottom: "15px" }}>
                            {successMsg}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", marginBottom: "30px", maxWidth: "600px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                            <label htmlFor="application-select" style={{ fontWeight: "bold", fontSize: "14px" }}>Select Application:</label>
                            <select
                                id="application-select"
                                value={selectedAppId}
                                onChange={(e) => setSelectedAppId(e.target.value)}
                                style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc", background: "white" }}
                                required
                            >
                                <option value="">-- Select Application --</option>
                                {applications.map((app) => (
                                    <option key={app.id} value={app.id}>
                                        Application #{app.id} - Status: {app.status} (Cycle: {app.applicationCycle})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                            <label htmlFor="docName" style={{ fontWeight: "bold", fontSize: "14px" }}>Document Name:</label>
                            <input
                                id="docName"
                                type="text"
                                value={docName}
                                onChange={(e) => setDocName(e.target.value)}
                                placeholder="e.g. Health Coach Certification"
                                style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
                                required
                            />
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                            <label htmlFor="file-upload" style={{ fontWeight: "bold", fontSize: "14px" }}>Select File (PDF, JPG, JPEG, PNG - Max 5MB):</label>
                            <input
                                id="file-upload"
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={handleFileChange}
                                style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc", background: "white" }}
                                required
                            />
                        </div>

                        {file && (
                            <div style={{ fontSize: "13px", color: "#555" }}>
                                Selected file: <strong>{file.name}</strong> ({(file.size / 1024 / 1024).toFixed(2)} MB)
                            </div>
                        )}

                        <button
                            type="submit"
                            className="card-btn"
                            style={{ background: "#111", color: "white", alignSelf: "flex-start", padding: "10px 24px" }}
                            disabled={uploading}
                        >
                            {uploading ? "Uploading..." : "Upload"}
                        </button>
                    </form>

                    <h3>Uploaded Documents for Selected Application</h3>
                    {loadingDocs ? (
                        <p style={{ color: "#666" }}>Loading documents...</p>
                    ) : documents.length === 0 ? (
                        <p style={{ color: "#888" }}>No documents uploaded yet for this application.</p>
                    ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            {documents.map((doc) => (
                                <div key={doc.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", border: "1px solid #eee", borderRadius: "8px" }}>
                                    <div>
                                        <strong style={{ fontSize: "15px" }}>{doc.documentName}</strong>
                                        <div style={{ fontSize: "13px", marginTop: "4px" }}>
                                            <button 
                                                className="card-btn" 
                                                style={{ background: "rgba(66,153,225,0.1)", color: "#3182ce", padding: "6px 12px", fontSize: "12px" }}
                                                onClick={() => handleViewFile(doc.id)}
                                            >
                                                View File
                                            </button>
                                        </div>
                                    </div>
                                    <button className="card-btn" style={{ background: "rgba(229,62,62,0.1)", color: "#e53e3e" }} onClick={() => handleDelete(doc.id)}>Delete</button>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default ApplicantDocuments;
