import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        const user = {
            name: name,
            email: email,
            password: password
        };

        try {
            const response = await axios.post(
                "http://localhost:8080/auth/register",
                user
            );

            console.log(response.data);

            setMessage(
                "Registration successful! Please check your email for verification."
            );

            setName("");
            setEmail("");
            setPassword("");

            setTimeout(() => {
                navigate("/");
            }, 2000);

        } catch (error) {
            console.log("Registration error:", error);

            if (error.response) {
                console.log("Status:", error.response.status);
                console.log("Response:", error.response.data);

                const data = error.response.data;

                if (typeof data === "string") {
                    setError(data);
                } else if (data?.message) {
                    setError(data.message);
                } else {
                    setError("Email is already registered. Please login.");
                }

            } else {
                setError(
                    "Unable to connect to the server. Please try again."
                );
            }
        }
    };

    return (
        <div className="register-container">
            <div className="register-box">
                <h1>Register</h1>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter a secure password"
                            required
                        />
                    </div>

                    <button type="submit">
                        Register
                    </button>
                </form>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {message && (
                    <p className="success-message">{message}</p>
                )}

                <p>Already have an account?</p>

                <button
                    type="button"
                    style={{ background: "none", border: "none", color: "#111", fontWeight: "bold", cursor: "pointer", textDecoration: "underline", fontSize: "15px" }}
                    onClick={() => navigate("/")}
                >
                    Login
                </button>
            </div>
        </div>
    );
};

export default Register;