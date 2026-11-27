import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, profile, loading, logout } = useAuth();
    const navigate = useNavigate();

    const [logoutError, setLogoutError] = useState("");

    const fullName = profile?.full_name?.trim() || "User";
    const firstName = fullName.split(" ")[0];
    const avatarLetter = firstName.charAt(0).toUpperCase();

    async function handleLogout() {
        setLogoutError("");

        try {
            await logout();
            navigate("/");
        } catch (error) {
            setLogoutError(error.message);
        }
    }

    return (
        <header className="navbar">

            <Link to="/" className="logo">
                Aro<span>ha</span>
            </Link>

            <nav className="nav-links">

                <Link to="/pgs">Find a PG</Link>

                {user && profile?.role === "owner" ? (

                    <>
                        <Link to="/owner-dashboard">
                            Dashboard
                        </Link>

                        <Link to="/enquiries">
                            Received Enquiries
                        </Link>
                    </>

                ) : user && profile?.role === "student" ? (

                    <Link to="/enquiries">
                        My Enquiries
                    </Link>

                ) : !user && !loading ? (

                    <Link to="/list-your-pg">
                        List Your PG
                    </Link>

                ) : null}

            </nav>

            <div className="nav-auth">

                {loading ? (

                    <span className="nav-user">
                        Loading...
                    </span>

                ) : user ? (

                    <>
                        <div className="nav-profile">

                            <div
                                className="user-avatar"
                                aria-hidden="true"
                            >
                                {avatarLetter}
                            </div>

                            <div className="nav-user-info">

                                <span className="nav-user">
                                    Hi, {firstName}
                                </span>

                                {profile && (
                                    <small className="nav-user-role">
                                        {profile.role === "owner"
                                            ? "PG Owner"
                                            : "Student"}
                                    </small>
                                )}

                            </div>

                        </div>

                        <button
                            className="login-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>

                ) : (

                    <button
                        className="login-btn"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>

                )}

                {logoutError && (
                    <small role="alert" className="nav-error">
                        {logoutError}
                    </small>
                )}

            </div>

        </header>
    );
}

export default Navbar;