import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    getStudentEnquiries,
    getOwnerEnquiries,
    updateEnquiryStatus
} from "../services/enquiryService";

function Enquiries() {
    const {
        user,
        profile,
        loading,
        profileError
    } = useAuth();

    const [enquiries, setEnquiries] = useState([]);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [updatingId, setUpdatingId] = useState(null);
    const [filter, setFilter] = useState("all");
    const [refresh, setRefresh] = useState(0);

    const isOwner = profile?.role === "owner";

    useEffect(() => {
        let cancelled = false;

        async function loadEnquiries() {
            setFetching(true);
            setError("");
            setEnquiries([]);

            if (!user || !profile) return;

            try {
                const data = isOwner
                    ? await getOwnerEnquiries(user.id)
                    : await getStudentEnquiries(user.id);

                if (!cancelled) {
                    setEnquiries(data);
                }

            } catch (error) {
                if (!cancelled) {
                    setError(error.message);
                }
            } finally {
                if (!cancelled) {
                    setFetching(false);
                }
            }
        }

        loadEnquiries();

        return () => {
            cancelled = true;
        };

    }, [user?.id, profile?.role, refresh]);

    async function handleStatusChange(id, status) {
        if (!isOwner || updatingId !== null) return;

        setUpdatingId(id);
        setError("");
        setSuccess("");

        try {
            const updatedEnquiry =
                await updateEnquiryStatus(id, status);

            setEnquiries((previous) =>
                previous.map((enquiry) =>
                    enquiry.id === id
                        ? {
                            ...enquiry,
                            status: updatedEnquiry.status
                        }
                        : enquiry
                )
            );

            setSuccess(
                `Enquiry ${status} successfully!`
            );

        } catch (error) {
            setError(error.message);
        } finally {
            setUpdatingId(null);
        }
    }

    if (loading) {
        return (
            <main className="dashboard-page">
                Loading account...
            </main>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (profileError) {
        return (
            <main className="dashboard-page">
                Unable to load your profile.
            </main>
        );
    }

    if (!profile || profile.id !== user.id) {
        return (
            <main className="dashboard-page">
                Loading profile...
            </main>
        );
    }

    const pendingCount = enquiries.filter(
        (item) => item.status === "pending"
    ).length;

    const acceptedCount = enquiries.filter(
        (item) => item.status === "accepted"
    ).length;

    const rejectedCount = enquiries.filter(
        (item) => item.status === "rejected"
    ).length;

    const filteredEnquiries = enquiries.filter(
        (item) =>
            filter === "all" || item.status === filter
    );

    return (
        <main className="dashboard-page">

            <Link
                to={isOwner ? "/owner-dashboard" : "/pgs"}
                className="back-link"
            >
                {isOwner
                    ? "← Back to Dashboard"
                    : "← Browse Properties"}
            </Link>

            <div className="dashboard-header">

                <div>
                    <p className="eyebrow">
                        {isOwner
                            ? "OWNER WORKSPACE"
                            : "STUDENT WORKSPACE"}
                    </p>

                    <h1>
                        {isOwner
                            ? "Received Enquiries"
                            : "My Enquiries"}
                    </h1>

                    <p>
                        {isOwner
                            ? "Review requests from interested students."
                            : "Track your accommodation requests."}
                    </p>
                </div>

                <button
                    className="dashboard-add-btn"
                    disabled={fetching || updatingId !== null}
                    onClick={() => setRefresh((value) => value + 1)}
                >
                    Refresh
                </button>

            </div>

            <section className="enquiry-stats">

                <div className="dashboard-stat">
                    <p>Total Enquiries</p>
                    <h2>{enquiries.length}</h2>
                </div>

                <div className="dashboard-stat">
                    <p>Pending</p>
                    <h2>{pendingCount}</h2>
                </div>

                <div className="dashboard-stat">
                    <p>Accepted</p>
                    <h2>{acceptedCount}</h2>
                </div>

                <div className="dashboard-stat">
                    <p>Rejected</p>
                    <h2>{rejectedCount}</h2>
                </div>

            </section>

            <div className="enquiry-filters">

                {["all", "pending", "accepted", "rejected"]
                    .map((status) => (

                        <button
                            key={status}
                            className={`enquiry-filter ${
                                filter === status ? "active" : ""
                            }`}
                            onClick={() => setFilter(status)}
                        >
                            {status.charAt(0).toUpperCase() +
                                status.slice(1)}
                        </button>

                    ))}

            </div>

            {error && (
                <div className="auth-error">{error}</div>
            )}

            {success && (
                <div className="dashboard-success">
                    {success}
                </div>
            )}

            {fetching ? (
                <p>Loading enquiries...</p>
            ) : filteredEnquiries.length === 0 ? (

                <div className="dashboard-empty">

                    <h3>No enquiries found.</h3>

                    <p>
                        {isOwner
                            ? "Student requests will appear here."
                            : "Your submitted requests will appear here."}
                    </p>

                </div>

            ) : (

                <section className="enquiry-list">

                    {filteredEnquiries.map((enquiry) => (

                        <article
                            className="enquiry-item"
                            key={enquiry.id}
                        >

                            <div className="enquiry-item-header">

                                <div>
                                    <h3>
                                        {enquiry.pgs?.name ||
                                            "Property"}
                                    </h3>

                                    <p>
                                        {enquiry.pgs?.location}
                                    </p>
                                </div>

                                <span
                                    className={`enquiry-status ${
                                        enquiry.status
                                    }`}
                                >
                                    {enquiry.status
                                        .charAt(0)
                                        .toUpperCase() +
                                        enquiry.status.slice(1)}
                                </span>

                            </div>

                            {isOwner && (

                                <div className="enquiry-contact">

                                    <p>
                                        <strong>Student:</strong>{" "}
                                        {enquiry.name}
                                    </p>

                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {enquiry.email}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {enquiry.phone || "Not provided"}
                                    </p>

                                </div>

                            )}

                            <div className="enquiry-message">

                                <small>MESSAGE</small>

                                <p>{enquiry.message}</p>

                            </div>

                            <div className="enquiry-item-footer">

                                <small>
                                    {new Date(
                                        enquiry.created_at
                                    ).toLocaleString("en-IN")}
                                </small>

                                <Link to={`/pg/${enquiry.pg_id}`}>
                                    View Property →
                                </Link>

                            </div>

                            {isOwner &&
                                enquiry.status === "pending" && (

                                    <div className="enquiry-actions">

                                        <button
                                            className="accept-btn"
                                            disabled={updatingId !== null}
                                            onClick={() =>
                                                handleStatusChange(
                                                    enquiry.id,
                                                    "accepted"
                                                )
                                            }
                                        >
                                            {updatingId === enquiry.id
                                                ? "Updating..."
                                                : "Accept"}
                                        </button>

                                        <button
                                            className="reject-btn"
                                            disabled={updatingId !== null}
                                            onClick={() =>
                                                handleStatusChange(
                                                    enquiry.id,
                                                    "rejected"
                                                )
                                            }
                                        >
                                            Reject
                                        </button>

                                    </div>

                                )}

                        </article>

                    ))}

                </section>

            )}

        </main>
    );
}

export default Enquiries;