import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-container">
            {/* Top Navigation Bar with Login & Register on Right Top */}
            <header className="landing-nav">
                <div className="landing-nav-brand" onClick={() => navigate("/")}>
                    <h1 className="landing-brand-title">Health Coach Application System</h1>
                </div>

                <div className="landing-nav-actions">
                    <button
                        className="landing-btn-login"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>
                    <button
                        className="landing-btn-register"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>
                </div>
            </header>

            {/* Main Landing Content */}
            <main className="landing-content">
                {/* Hero Card */}
                <section className="landing-hero-card">
                    <div className="landing-pill">
                        <span>✦</span> Official Certification & Onboarding System
                    </div>

                    <h2 className="landing-hero-title">
                        Empowering Health Coaches. Transforming Wellness.
                    </h2>

                    <p className="landing-hero-subtitle">
                        A modern, transparent application and review platform designed for aspiring health coaches.
                        Submit qualifications, manage credentials, and follow your certification journey with complete clarity.
                    </p>

                    <div className="landing-hero-buttons">
                        <button
                            className="hero-btn-primary"
                            onClick={() => navigate("/register")}
                        >
                            Apply as Health Coach →
                        </button>
                        <button
                            className="hero-btn-secondary"
                            onClick={() => navigate("/login")}
                        >
                            Sign In to Portal
                        </button>
                    </div>

                    {/* Stats / Trust Badges */}
                    <div className="landing-stats-bar">
                        <div className="landing-stat-item">
                            <span className="landing-stat-number">100%</span>
                            <span className="landing-stat-label">Secure Local Document Storage</span>
                        </div>
                        <div className="landing-stat-item">
                            <span className="landing-stat-number">3-Tier</span>
                            <span className="landing-stat-label">Role-Based System Access</span>
                        </div>
                        <div className="landing-stat-item">
                            <span className="landing-stat-number">Real-Time</span>
                            <span className="landing-stat-label">Evaluation & Status Updates</span>
                        </div>
                    </div>
                </section>

                {/* System Capabilities Section */}
                <section style={{ width: "100%" }}>
                    <div className="landing-section-header">
                        <h3 className="landing-section-title">Platform Features</h3>
                        <p className="landing-section-desc">
                            Built for accuracy, compliance, and streamlined candidate assessment.
                        </p>
                    </div>

                    <div className="landing-features-grid">
                        <div className="landing-feature-card">
                            <span className="feature-tag">Multiple Cycles</span>
                            <h4 className="feature-title">Cycle Applications</h4>
                            <p className="feature-description">
                                Create and submit applications across designated application cycles with custom experience metrics and qualification details.
                            </p>
                        </div>

                        <div className="landing-feature-card">
                            <span className="feature-tag">Document Vault</span>
                            <h4 className="feature-title">Verified File Vault</h4>
                            <p className="feature-description">
                                Attach certifications, diplomas, and state licenses (PDF, JPG, PNG up to 5MB) with instant in-browser document previews.
                            </p>
                        </div>

                        <div className="landing-feature-card">
                            <span className="feature-tag">Quality Assurance</span>
                            <h4 className="feature-title">Expert Peer Review</h4>
                            <p className="feature-description">
                                Certified reviewers evaluate submissions with structured evaluation notes, approving or requesting revisions with full audit trails.
                            </p>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section className="landing-steps-section">
                    <div className="landing-section-header" style={{ marginBottom: 0 }}>
                        <h3 className="landing-section-title">How It Works</h3>
                        <p className="landing-section-desc">
                            Three simple steps to submit and track your health coach certification.
                        </p>
                    </div>

                    <div className="landing-steps-grid">
                        <div className="step-card">
                            <div className="step-number">01</div>
                            <h5 className="step-title">Register Account</h5>
                            <p className="step-desc">
                                Create your applicant credentials to gain access to your personal candidate dashboard.
                            </p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">02</div>
                            <h5 className="step-title">Submit Credentials</h5>
                            <p className="step-desc">
                                Fill out your application profile and upload supporting certifications directly to your cycle.
                            </p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">03</div>
                            <h5 className="step-title">Track Evaluation</h5>
                            <p className="step-desc">
                                Monitor reviewer feedback in real-time and view your decision status and notifications.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Simple Clean Footer */}
            <footer className="landing-footer">
                <div className="landing-footer-content">
                    <div>
                        <strong>Health Coach Application System</strong> • Onboarding & Certification Portal
                    </div>
                    <div>
                        © 2026 Health Coach Application System. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
