const ErrorMessage = ({ message }) => {
    if (!message) return null;
    return (
        <div style={{
            padding: "15px",
            background: "rgba(229, 62, 62, 0.1)",
            border: "1px solid rgba(229, 62, 62, 0.2)",
            borderRadius: "10px",
            color: "#e53e3e",
            fontSize: "14px",
            fontWeight: "500",
            marginBottom: "20px"
        }}>
            {message}
        </div>
    );
};

export default ErrorMessage;
