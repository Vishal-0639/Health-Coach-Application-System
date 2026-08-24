const StatCard = ({ title, value, description, btnText, onBtnClick, disabled }) => {
    return (
        <div className="dashboard-card">
            <div>
                <h2 className="card-title">{title}</h2>
                <div className="card-value">{value}</div>
                <p className="card-description">{description}</p>
            </div>
            {btnText && (
                <button
                    className="card-btn"
                    onClick={onBtnClick}
                    disabled={disabled}
                    style={disabled ? { cursor: "not-allowed", opacity: 0.6 } : {}}
                >
                    {btnText}
                </button>
            )}
        </div>
    );
};

export default StatCard;
