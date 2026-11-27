import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Signup() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [hometown, setHometown] = useState("");
    const [role, setRole] = useState("student");

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            const data = await signup(
                fullName.trim(),
                email.trim(),
                password,
                role,
                hometown.trim()
            );

            if (data.session) {
                navigate("/");
            } else {
                setSuccess(true);
            }

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">
            <div className="auth-card">

                <p className="eyebrow">FIND YOUR SPACE</p>

                <h1>Create an account.</h1>

                <p className="auth-subtitle">
                    Start your journey towards a place that feels like home.
                </p>

                {error && (
                    <div className="auth-error">{error}</div>
                )}

                {success ? (
                    <div className="auth-success">
                        <h3>Check your inbox!</h3>

                        <p>
                            If registration was successful, you will
                            receive an email confirmation link.
                            Verify your email before signing in.
                        </p>

                        <Link to="/login" className="auth-submit-btn">
                            Back to Login
                        </Link>
                    </div>
                ) : (
                    <form className="auth-form" onSubmit={handleSubmit}>

                        <label>Full name</label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />

                        <label>Email address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />

                        <label>Hometown</label>

                        <input
                            type="text"
                            placeholder="e.g. Lucknow, Uttar Pradesh"
                            value={hometown}
                            onChange={(e) => setHometown(e.target.value)}
                        />

                        <label>I am a</label>

                        <div className="role-options">

                            <button
                                type="button"
                                className={`role-option ${
                                    role === "student" ? "selected" : ""
                                }`}
                                onClick={() => setRole("student")}
                            >
                                Student
                            </button>

                            <button
                                type="button"
                                className={`role-option ${
                                    role === "owner" ? "selected" : ""
                                }`}
                                onClick={() => setRole("owner")}
                            >
                                PG Owner
                            </button>

                        </div>

                        <label>Password</label>

                        <div className="password-field">

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Minimum 8 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                minLength={8}
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                        <button
                            type="submit"
                            className="auth-submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Create Account"}
                        </button>

                    </form>
                )}

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login">Sign In</Link>
                </p>

            </div>
        </main>
    );
}

export default Signup;