import { useState } from "react";
import StatCard from "../../components/StatCard";

const AdminOverview = ({ users = [], applications = [], notifications = [], onTabChange }) => {
    const unreadNotifications = notifications.filter(n => !n.isRead).length;

    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [hoveredBarIndex, setHoveredBarIndex] = useState(null);

    // Preset Date Filters Helper
    const formatDateForInput = (d) => {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const handlePresetRange = (preset) => {
        const now = new Date();
        if (preset === "ALL") {
            setStartDate("");
            setEndDate("");
        } else if (preset === "30_DAYS") {
            const start = new Date();
            start.setDate(now.getDate() - 30);
            setStartDate(formatDateForInput(start));
            setEndDate(formatDateForInput(now));
        } else if (preset === "THIS_MONTH") {
            const start = new Date(now.getFullYear(), now.getMonth(), 1);
            const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
            setStartDate(formatDateForInput(start));
            setEndDate(formatDateForInput(end));
        } else if (preset === "THIS_YEAR") {
            const start = new Date(now.getFullYear(), 0, 1);
            const end = new Date(now.getFullYear(), 11, 31);
            setStartDate(formatDateForInput(start));
            setEndDate(formatDateForInput(end));
        }
    };

    // Filter applications by selected date range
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

    // Compute period KPI metrics
    const totalInPeriod = filteredByDateApps.length;
    const approvedInPeriod = filteredByDateApps.filter(a => a.status === "APPROVED").length;
    const rejectedInPeriod = filteredByDateApps.filter(a => a.status === "REJECTED").length;
    const pendingInPeriod = filteredByDateApps.filter(a => a.status === "PENDING" || a.status === "UNDER_REVIEW").length;

    const approvalRate = totalInPeriod > 0 ? ((approvedInPeriod / totalInPeriod) * 100).toFixed(1) : "0.0";
    const rejectionRate = totalInPeriod > 0 ? ((rejectedInPeriod / totalInPeriod) * 100).toFixed(1) : "0.0";
    const pendingRate = totalInPeriod > 0 ? ((pendingInPeriod / totalInPeriod) * 100).toFixed(1) : "0.0";

    // Chronological monthly trends aggregation
    const trendsMap = {};
    applications.forEach(app => {
        if (!app.submissionDate) return;
        const date = new Date(app.submissionDate);
        const sortKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        const label = date.toLocaleString("default", { month: "short", year: "numeric" });
        if (!trendsMap[sortKey]) {
            trendsMap[sortKey] = { label, count: 0, sortKey };
        }
        trendsMap[sortKey].count += 1;
    });

    const trendData = Object.keys(trendsMap).sort().map(key => trendsMap[key]);
    const maxCount = Math.max(...trendData.map(d => d.count), 1);

    // Peak month & average calculations
    const peakMonth = trendData.length > 0
        ? trendData.reduce((prev, current) => (prev.count > current.count ? prev : current), trendData[0])
        : null;
    const avgMonthly = trendData.length > 0
        ? (applications.length / trendData.length).toFixed(1)
        : "0.0";

    // Y-Axis Tick values
    const yTicks = [
        maxCount,
        Math.max(1, Math.round(maxCount * 0.66)),
        Math.max(1, Math.round(maxCount * 0.33)),
        0
    ].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => b - a);

    return (
        <>
            {/* Top Stat Cards */}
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

            {/* Applications Period Report */}
            <div className="activity-section" style={{ marginTop: "30px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "15px", marginBottom: "20px" }}>
                    <div>
                        <h2 style={{ margin: 0 }}>Applications Period Report</h2>
                        <p style={{ margin: "4px 0 0 0", color: "#666", fontSize: "14px" }}>
                            Filter and analyze application throughput, decision ratios, and intake volume.
                        </p>
                    </div>

                    {/* Quick Range Presets */}
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#888", marginRight: "4px" }}>Quick:</span>
                        <button
                            type="button"
                            onClick={() => handlePresetRange("ALL")}
                            className="card-btn"
                            style={{
                                padding: "6px 12px",
                                fontSize: "12px",
                                background: !startDate && !endDate ? "#111" : "#f0f0f0",
                                color: !startDate && !endDate ? "#fff" : "#111"
                            }}
                        >
                            All Time
                        </button>
                        <button
                            type="button"
                            onClick={() => handlePresetRange("30_DAYS")}
                            className="card-btn"
                            style={{ padding: "6px 12px", fontSize: "12px" }}
                        >
                            Last 30 Days
                        </button>
                        <button
                            type="button"
                            onClick={() => handlePresetRange("THIS_MONTH")}
                            className="card-btn"
                            style={{ padding: "6px 12px", fontSize: "12px" }}
                        >
                            This Month
                        </button>
                        <button
                            type="button"
                            onClick={() => handlePresetRange("THIS_YEAR")}
                            className="card-btn"
                            style={{ padding: "6px 12px", fontSize: "12px" }}
                        >
                            This Year
                        </button>
                    </div>
                </div>

                {/* Date Inputs Filter Bar */}
                <div style={{
                    display: "flex",
                    gap: "15px",
                    alignItems: "flex-end",
                    flexWrap: "wrap",
                    padding: "16px 20px",
                    background: "rgba(0, 0, 0, 0.02)",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                    borderRadius: "12px",
                    marginBottom: "24px"
                }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "12px", fontWeight: "700", color: "#444" }}>From Date:</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            style={{
                                padding: "8px 12px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "13px",
                                background: "#fff"
                            }}
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        <label style={{ fontSize: "12px", fontWeight: "700", color: "#444" }}>To Date:</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            style={{
                                padding: "8px 12px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "13px",
                                background: "#fff"
                            }}
                        />
                    </div>
                    {(startDate || endDate) && (
                        <button
                            className="card-btn"
                            style={{
                                height: "36px",
                                background: "#fff",
                                border: "1px solid #ddd",
                                color: "#666",
                                fontSize: "13px"
                            }}
                            onClick={() => { setStartDate(""); setEndDate(""); }}
                        >
                            Clear Filter
                        </button>
                    )}
                    <span style={{ fontSize: "13px", color: "#888", marginLeft: "auto", alignSelf: "center" }}>
                        Showing <strong>{filteredByDateApps.length}</strong> of <strong>{applications.length}</strong> total submissions
                    </span>
                </div>

                {/* Period KPI Stat Grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: "16px",
                    marginBottom: "24px"
                }}>
                    {/* Total in Period */}
                    <div style={{
                        padding: "18px",
                        background: "#fff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "14px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.02)"
                    }}>
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#718096", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Intake Total
                        </span>
                        <div style={{ fontSize: "28px", fontWeight: "800", color: "#111", margin: "6px 0 2px 0" }}>
                            {totalInPeriod}
                        </div>
                        <span style={{ fontSize: "12px", color: "#a0aec0" }}>Applications in range</span>
                    </div>

                    {/* Approved */}
                    <div style={{
                        padding: "18px",
                        background: "rgba(72, 187, 120, 0.08)",
                        border: "1px solid rgba(72, 187, 120, 0.25)",
                        borderRadius: "14px"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#2f855a", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                Approved
                            </span>
                            <span style={{ fontSize: "11px", fontWeight: "800", background: "#38a169", color: "#fff", padding: "2px 7px", borderRadius: "10px" }}>
                                {approvalRate}%
                            </span>
                        </div>
                        <div style={{ fontSize: "28px", fontWeight: "800", color: "#22543d", margin: "6px 0 2px 0" }}>
                            {approvedInPeriod}
                        </div>
                        <span style={{ fontSize: "12px", color: "#276749" }}>Certified applicants</span>
                    </div>

                    {/* Pending / In Review */}
                    <div style={{
                        padding: "18px",
                        background: "rgba(237, 137, 54, 0.08)",
                        border: "1px solid rgba(237, 137, 54, 0.25)",
                        borderRadius: "14px"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#c05621", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                In Review / Pending
                            </span>
                            <span style={{ fontSize: "11px", fontWeight: "800", background: "#dd6b20", color: "#fff", padding: "2px 7px", borderRadius: "10px" }}>
                                {pendingRate}%
                            </span>
                        </div>
                        <div style={{ fontSize: "28px", fontWeight: "800", color: "#7b341e", margin: "6px 0 2px 0" }}>
                            {pendingInPeriod}
                        </div>
                        <span style={{ fontSize: "12px", color: "#9c4221" }}>Awaiting evaluation</span>
                    </div>

                    {/* Rejected */}
                    <div style={{
                        padding: "18px",
                        background: "rgba(229, 62, 62, 0.08)",
                        border: "1px solid rgba(229, 62, 62, 0.25)",
                        borderRadius: "14px"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#c53030", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                Rejected
                            </span>
                            <span style={{ fontSize: "11px", fontWeight: "800", background: "#e53e3e", color: "#fff", padding: "2px 7px", borderRadius: "10px" }}>
                                {rejectionRate}%
                            </span>
                        </div>
                        <div style={{ fontSize: "28px", fontWeight: "800", color: "#742a2a", margin: "6px 0 2px 0" }}>
                            {rejectedInPeriod}
                        </div>
                        <span style={{ fontSize: "12px", color: "#9b2c2c" }}>Unmet requirements</span>
                    </div>
                </div>

                {/* Stacked Distribution Bar */}
                {totalInPeriod > 0 && (
                    <div style={{ marginTop: "16px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: "700", color: "#555", marginBottom: "8px" }}>
                            <span>Period Decision Breakdown</span>
                            <span>100% Distribution</span>
                        </div>

                        <div style={{
                            height: "14px",
                            borderRadius: "7px",
                            display: "flex",
                            overflow: "hidden",
                            background: "#e2e8f0",
                            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.1)"
                        }}>
                            {approvedInPeriod > 0 && (
                                <div
                                    title={`Approved: ${approvedInPeriod} (${approvalRate}%)`}
                                    style={{
                                        width: `${approvalRate}%`,
                                        background: "#38a169",
                                        transition: "width 0.4s ease"
                                    }}
                                />
                            )}
                            {pendingInPeriod > 0 && (
                                <div
                                    title={`Pending: ${pendingInPeriod} (${pendingRate}%)`}
                                    style={{
                                        width: `${pendingRate}%`,
                                        background: "#dd6b20",
                                        transition: "width 0.4s ease"
                                    }}
                                />
                            )}
                            {rejectedInPeriod > 0 && (
                                <div
                                    title={`Rejected: ${rejectedInPeriod} (${rejectionRate}%)`}
                                    style={{
                                        width: `${rejectionRate}%`,
                                        background: "#e53e3e",
                                        transition: "width 0.4s ease"
                                    }}
                                />
                            )}
                        </div>

                        {/* Legend */}
                        <div style={{ display: "flex", gap: "20px", marginTop: "12px", fontSize: "12px", color: "#666", flexWrap: "wrap" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#38a169" }} />
                                <span>Approved: <strong>{approvedInPeriod}</strong> ({approvalRate}%)</span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#dd6b20" }} />
                                <span>Pending / In Review: <strong>{pendingInPeriod}</strong> ({pendingRate}%)</span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e53e3e" }} />
                                <span>Rejected: <strong>{rejectedInPeriod}</strong> ({rejectionRate}%)</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Application Trends Over Time Graph */}
            <div className="activity-section" style={{ marginTop: "30px", paddingBottom: "30px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "24px" }}>
                    <div>
                        <h2 style={{ margin: 0 }}>Application Trends Over Time</h2>
                        <p style={{ margin: "4px 0 0 0", color: "#666", fontSize: "14px" }}>
                            Monthly application submission volume and intake progression.
                        </p>
                    </div>

                    {trendData.length > 0 && (
                        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                            {peakMonth && (
                                <div style={{
                                    fontSize: "12px",
                                    padding: "6px 12px",
                                    background: "rgba(0, 0, 0, 0.04)",
                                    border: "1px solid rgba(0, 0, 0, 0.08)",
                                    borderRadius: "8px",
                                    color: "#333"
                                }}>
                                    Peak Volume: <strong>{peakMonth.label} ({peakMonth.count})</strong>
                                </div>
                            )}
                            <div style={{
                                fontSize: "12px",
                                padding: "6px 12px",
                                background: "rgba(0, 0, 0, 0.04)",
                                border: "1px solid rgba(0, 0, 0, 0.08)",
                                borderRadius: "8px",
                                color: "#333"
                            }}>
                                Avg: <strong>{avgMonthly}</strong> / month
                            </div>
                        </div>
                    )}
                </div>

                {trendData.length === 0 ? (
                    <div style={{
                        padding: "40px 20px",
                        textAlign: "center",
                        background: "#fff",
                        border: "1px dashed #cbd5e0",
                        borderRadius: "14px",
                        color: "#718096"
                    }}>
                        <p style={{ fontSize: "15px", fontWeight: "600", margin: "0 0 6px 0" }}>No submission trends recorded yet</p>
                        <p style={{ fontSize: "13px", margin: 0, color: "#a0aec0" }}>When applicants submit applications, monthly progression will visualize here.</p>
                    </div>
                ) : (
                    <div style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "16px",
                        padding: "24px 24px 16px 16px",
                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)"
                    }}>
                        {/* Chart Grid Container */}
                        <div style={{
                            display: "flex",
                            height: "260px",
                            position: "relative"
                        }}>
                            {/* Y-Axis Column */}
                            <div style={{
                                width: "40px",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                paddingBottom: "36px",
                                fontSize: "11px",
                                fontWeight: "600",
                                color: "#a0aec0",
                                textAlign: "right",
                                paddingRight: "10px",
                                boxSizing: "border-box"
                            }}>
                                {yTicks.map((val, idx) => (
                                    <span key={idx}>{val}</span>
                                ))}
                            </div>

                            {/* Chart Bars & Grid Lines Area */}
                            <div style={{
                                flex: 1,
                                position: "relative",
                                display: "flex",
                                flexDirection: "column"
                            }}>
                                {/* Faint Horizontal Grid Lines */}
                                <div style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: "36px",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    pointerEvents: "none"
                                }}>
                                    {yTicks.map((_, idx) => (
                                        <div
                                            key={idx}
                                            style={{
                                                width: "100%",
                                                borderBottom: idx === yTicks.length - 1 ? "1px solid #cbd5e0" : "1px dashed #edf2f7"
                                            }}
                                        />
                                    ))}
                                </div>

                                {/* Bars Columns */}
                                <div style={{
                                    flex: 1,
                                    display: "flex",
                                    alignItems: "flex-end",
                                    gap: "24px",
                                    paddingBottom: "36px",
                                    position: "relative",
                                    zIndex: 1,
                                    overflowX: "auto"
                                }}>
                                    {trendData.map((d, index) => {
                                        const heightPercentage = Math.max(8, (d.count / maxCount) * 82);
                                        const isHovered = hoveredBarIndex === index;

                                        return (
                                            <div
                                                key={d.sortKey}
                                                onMouseEnter={() => setHoveredBarIndex(index)}
                                                onMouseLeave={() => setHoveredBarIndex(null)}
                                                style={{
                                                    flex: 1,
                                                    minWidth: "65px",
                                                    height: "100%",
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    justifyContent: "flex-end",
                                                    alignItems: "center",
                                                    cursor: "pointer",
                                                    position: "relative"
                                                }}
                                            >
                                                {/* Value badge on top of bar */}
                                                <div style={{
                                                    fontSize: "12px",
                                                    fontWeight: "800",
                                                    color: isHovered ? "#111" : "#4a5568",
                                                    background: isHovered ? "#fff" : "rgba(0, 0, 0, 0.04)",
                                                    border: isHovered ? "1px solid #cbd5e0" : "1px solid transparent",
                                                    boxShadow: isHovered ? "0 4px 12px rgba(0, 0, 0, 0.1)" : "none",
                                                    padding: "2px 8px",
                                                    borderRadius: "10px",
                                                    marginBottom: "6px",
                                                    transition: "all 0.2s ease"
                                                }}>
                                                    {d.count}
                                                </div>

                                                {/* Bar Pillar */}
                                                <div
                                                    style={{
                                                        width: "36px",
                                                        height: `${heightPercentage}%`,
                                                        background: isHovered
                                                            ? "linear-gradient(180deg, #000000 0%, #1a202c 100%)"
                                                            : "linear-gradient(180deg, #1a202c 0%, #2d3748 100%)",
                                                        borderRadius: "8px 8px 0 0",
                                                        boxShadow: isHovered
                                                            ? "0 8px 20px rgba(0, 0, 0, 0.25)"
                                                            : "0 2px 6px rgba(0, 0, 0, 0.08)",
                                                        transform: isHovered ? "translateY(-4px)" : "none",
                                                        transition: "all 0.25s ease"
                                                    }}
                                                />

                                                {/* Month Label below baseline */}
                                                <span style={{
                                                    position: "absolute",
                                                    bottom: "-28px",
                                                    fontSize: "12px",
                                                    fontWeight: isHovered ? "700" : "500",
                                                    color: isHovered ? "#111" : "#718096",
                                                    whiteSpace: "nowrap",
                                                    transition: "color 0.2s ease"
                                                }}>
                                                    {d.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminOverview;
