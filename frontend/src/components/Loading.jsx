const Loading = ({ message = "Loading data..." }) => {
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px", color: "#666" }}>
            <div className="spinner" style={{
                width: "40px",
                height: "40px",
                border: "4px solid rgba(0,0,0,0.1)",
                borderTop: "4px solid #111",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                marginBottom: "15px"
            }}></div>
            <span>{message}</span>
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default Loading;
