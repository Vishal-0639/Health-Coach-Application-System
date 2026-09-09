import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PasswordInput from "../../components/PasswordInput";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const loginData = {
            email: email,
            password: password
        };

        try {
            const response = await axios.post(
                "http://localhost:8080/auth/login",
                loginData
            );

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("role", response.data.role);
            localStorage.setItem("email", response.data.email);

            setMessage("Login successful!");

            if (response.data.role === "APPLICANT") {
                navigate("/applicant");
            } else if (response.data.role === "REVIEWER") {
                navigate("/reviewer");
            } else if (response.data.role === "ADMIN") {
                navigate("/admin");
            }

        } catch (error) {
            console.error("Login error:", error);

            if (error.response) {
                setError(
                    error.response.data.message ||
                    "Invalid email or password."
                );
            } else {
                setError(
                    "Unable to connect to the server."
                );
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>Health Coach</h1>
                <p>Login to your account</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <PasswordInput
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Login
                    </button>
                </form>

                {message && (
                    <p style={{ color: "green", fontSize: "14px", marginTop: "10px" }}>
                        {message}
                    </p>
                )}

                {error && (
                    <p style={{ color: "red", fontSize: "14px", marginTop: "10px" }}>
                        {error}
                    </p>
                )}

                <p style={{ marginTop: "20px", marginBottom: "8px", fontSize: "14px" }}>
                    Don't have an account?
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/register")}
                    style={{
                        background: "none",
                        border: "none",
                        color: "#111",
                        fontWeight: "bold",
                        cursor: "pointer",
                        textDecoration: "underline",
                        fontSize: "15px",
                        marginBottom: "15px"
                    }}
                >
                    Create an account
                </button>

                <div>
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        style={{
                            background: "none",
                            border: "none",
                            color: "#666",
                            fontSize: "13px",
                            cursor: "pointer",
                            textDecoration: "none"
                        }}
                    >
                        ← Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
