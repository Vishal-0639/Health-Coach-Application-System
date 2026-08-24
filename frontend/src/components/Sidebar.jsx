const Sidebar = ({ logo = "🌱 Health Coach", menuItems = [], activeItem, onItemClick, onLogout }) => {
    return (
        <div className="sidebar">
            <div className="sidebar-top">
                <div className="sidebar-logo">{logo}</div>
                <div className="sidebar-menu">
                    {menuItems.map((item) => (
                        <div
                            key={item.id}
                            className={`sidebar-link ${activeItem === item.id ? "active" : ""}`}
                            onClick={() => onItemClick(item.id)}
                        >
                            {item.label}
                        </div>
                    ))}
                </div>
            </div>
            <button className="sidebar-logout-btn" onClick={onLogout}>
                Logout
            </button>
        </div>
    );
};

export default Sidebar;
