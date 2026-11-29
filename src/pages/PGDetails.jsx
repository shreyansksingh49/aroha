import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getPGById } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { createEnquiry } from "../services/enquiryService";
import ResidencyPanel from "../components/ResidencyPanel";

function PGDetails() {
    const { id } = useParams();

    const {
        user,
        profile,
        loading: authLoading,
        profileError
    } = useAuth();

    const [pg, setPg] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [activeImage, setActiveImage] = useState(0);
    const [showEnquiry, setShowEnquiry] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [enquiryError, setEnquiryError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadPG() {
            setLoading(true);
            setError("");
            setPg(null);
            setActiveImage(0);
            setShowEnquiry(false);
            setSubmitted(false);
            setEnquiryError("");

            try {
                const data = await getPGById(id);

                if (!cancelled) {
                    setPg(data);
                }
            } catch (error) {
                if (!cancelled) {
                    setError(error.message);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadPG();

        return () => {
            cancelled = true;
        };
    }, [id]);

    useEffect(() => {
        setShowEnquiry(false);
        setSubmitted(false);
        setEnquiryError("");
    }, [user?.id]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (submitting) return;

        setEnquiryError("");

        if (!user || profile?.role !== "student") {
            setEnquiryError(
                "Please sign in with a student account."
            );
            return;
        }

        if (!pg?.owner_id) {
            setEnquiryError(
                "This property does not have an assigned owner."
            );
            return;
        }

        const formData = new FormData(event.currentTarget);

        const name = String(formData.get("name") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const message = String(formData.get("message") || "").trim();

        if (!name || !message || !/^[0-9]{10}$/.test(phone)) {
            setEnquiryError("Please enter valid enquiry details.");
            return;
        }

        setSubmitting(true);

        try {
            await createEnquiry({
                student_id: user.id,
                pg_id: pg.id,
                name: name,
                email: user.email,
                phone: phone,
                message: message
            });

            setSubmitted(true);

        } catch (error) {
            setEnquiryError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <main className="pg-details">
                <h2>Loading property details...</h2>
            </main>
        );
    }

    if (error || !pg) {
        return (
            <main className="pg-details not-found">
                <h1>Unable to load property</h1>

                <p>{error || "PG not found."}</p>

                <Link to="/pgs" className="back-link">
                    ← Back to listings
                </Link>
            </main>
        );
    }

    const canEnquire =
        !authLoading &&
        user &&
        profile?.role === "student" &&
        pg.owner_id;

    return (
        <main className="pg-details">

            <Link to="/pgs" className="back-link">
                ← Back to listings
            </Link>

            <section className="details-header">

                <div>
                    <p className="eyebrow">
                        EXPLORE YOUR STAY
                    </p>

                    <h1>{pg.name}</h1>

                    <p className="details-location">
                        📍 {pg.location}
                    </p>

                    {pg.is_demo ? (
                        <p className="hero-note">
                            Demo property · Illustrative listing
                        </p>
                    ) : (
                        <p className="hero-note">
                            Owner-submitted · Not independently verified
                        </p>
                    )}
                </div>

                <div className="details-rating">
                    {Number(pg.rating) > 0
                        ? `★ ${pg.rating} / 5`
                        : "Not rated yet"}
                </div>

            </section>

            {/* Interactive image gallery */}

            <section className="property-gallery">

                <div className="gallery-main">

                    {pg.images?.length > 0 ? (
                        <img
                            src={pg.images[activeImage]}
                            alt={`${pg.name} property`}
                        />
                    ) : (
                        <p>No property images available.</p>
                    )}

                </div>

                <div className="gallery-side">

                    {pg.images?.map((image, index) => (
                        <button
                            key={`${image}-${index}`}
                            type="button"
                            className={`gallery-thumbnail ${activeImage === index ? "active" : ""
                                }`}
                            onClick={() => setActiveImage(index)}
                            aria-label={`View property image ${index + 1}`}
                        >
                            <img
                                src={image}
                                alt={`Property view ${index + 1}`}
                            />
                        </button>
                    ))}

                </div>

            </section>

            <section className="details-layout">

                <div className="details-main-content">

                    <div className="property-intro">

                        <div>
                            <p className="details-category">
                                {pg.type}
                            </p>

                            <h2>{pg.sharing}</h2>
                        </div>

                        <div className="property-price">

                            <h2>
                                ₹{pg.price.toLocaleString("en-IN")}
                            </h2>

                            <span>per month</span>

                        </div>

                    </div>

                    <div className="details-divider"></div>

                    <section className="details-section">
                        <h3>About this property</h3>
                        <p>{pg.description}</p>
                    </section>

                    <div className="details-divider"></div>

                    <section className="details-section">

                        <h3>Room information</h3>

                        <div className="room-info-grid">

                            <div className="room-info-item">
                                <span>Room Type</span>
                                <strong>{pg.sharing}</strong>
                            </div>

                            <div className="room-info-item">
                                <span>Accommodation</span>
                                <strong>{pg.type}</strong>
                            </div>

                            <div className="room-info-item">
                                <span>Location</span>
                                <strong>{pg.location}</strong>
                            </div>

                        </div>

                    </section>

                    <div className="details-divider"></div>

                    <section className="details-section">

                        <h3>What this PG offers</h3>

                        <div className="amenities">

                            {pg.amenities?.map((amenity, index) => (
                                <div
                                    className="amenity-item"
                                    key={`${amenity}-${index}`}
                                >
                                    <span>✓</span>
                                    {amenity}
                                </div>
                            ))}

                        </div>

                    </section>

                    {!authLoading &&
                        user &&
                        profile?.id === user.id &&
                        profile?.role === "student" && (
                            <ResidencyPanel
                                key={`${user.id}-${pg.id}`}
                                pg={pg}
                            />
                        )}

                </div>

                <aside className="enquiry-card">

                    <p className="enquiry-label">
                        MONTHLY RENT
                    </p>

                    <div className="enquiry-price">
                        ₹{pg.price.toLocaleString("en-IN")}
                        <span>/ month</span>
                    </div>

                    <p className="enquiry-description">
                        Interested in this property?
                        Send an enquiry to get started.
                    </p>

                    {authLoading ? (
                        <p className="enquiry-note">
                            Checking your account...
                        </p>
                    ) : !pg.owner_id ? (
                        <div className="auth-error">
                            This is an illustrative listing without
                            an assigned owner. Enquiries are unavailable.
                        </div>
                    ) : !user ? (
                        <>
                            <Link
                                to="/login"
                                className="auth-submit-btn"
                            >
                                Login to Contact Owner
                            </Link>

                            <p className="enquiry-note">
                                Sign in with your student account.
                            </p>
                        </>
                    ) : profileError ? (
                        <div className="auth-error">
                            Unable to load your account profile.
                        </div>
                    ) : !profile ? (
                        <p className="enquiry-note">
                            Loading your profile...
                        </p>
                    ) : profile.role !== "student" ? (
                        <div className="auth-error">
                            Only student accounts can send enquiries.
                        </div>
                    ) : (
                        <button
                            className="contact-btn"
                            disabled={submitting}
                            onClick={() => {
                                setShowEnquiry(!showEnquiry);
                                setSubmitted(false);
                                setEnquiryError("");
                            }}
                        >
                            {showEnquiry
                                ? "Close Enquiry Form"
                                : "Contact Owner"}
                        </button>
                    )}

                    {showEnquiry && canEnquire && (
                        <div className="enquiry-form-container">

                            {submitted ? (
                                <div className="success-message">

                                    <div className="success-icon">
                                        ✓
                                    </div>

                                    <h3>Enquiry sent successfully!</h3>

                                    <p>
                                        Your enquiry has been saved.
                                        The property owner can review
                                        your request.
                                    </p>

                                    <p className="enquiry-status pending">
                                        Status: Pending
                                    </p>

                                    <button
                                        className="form-submit-btn"
                                        onClick={() => {
                                            setSubmitted(false);
                                            setShowEnquiry(false);
                                        }}
                                    >
                                        Done
                                    </button>

                                </div>
                            ) : (
                                <>
                                    <h3>Send an enquiry</h3>

                                    <p className="form-subtitle">
                                        Fill in your details below.
                                    </p>

                                    {enquiryError && (
                                        <div className="auth-error">
                                            {enquiryError}
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit}>

                                        <label htmlFor="enquiry-name">
                                            Your Name
                                        </label>

                                        <input
                                            id="enquiry-name"
                                            name="name"
                                            type="text"
                                            defaultValue={
                                                profile.full_name
                                            }
                                            placeholder="Enter your name"
                                            required
                                        />

                                        <label htmlFor="enquiry-email">
                                            Email Address
                                        </label>

                                        <input
                                            id="enquiry-email"
                                            type="email"
                                            value={user.email || ""}
                                            readOnly
                                        />

                                        <label htmlFor="enquiry-phone">
                                            Phone Number
                                        </label>

                                        <input
                                            id="enquiry-phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="10-digit mobile number"
                                            pattern="[0-9]{10}"
                                            maxLength={10}
                                            title="Enter a valid 10-digit phone number"
                                            required
                                        />

                                        <label htmlFor="enquiry-message">
                                            Message
                                        </label>

                                        <textarea
                                            id="enquiry-message"
                                            name="message"
                                            placeholder="I'm interested in this PG..."
                                            rows="4"
                                            required
                                        />

                                        <p className="enquiry-note">
                                            Your name, email, phone number
                                            and message will be shared with
                                            the property owner.
                                        </p>

                                        <button
                                            type="submit"
                                            className="form-submit-btn"
                                            disabled={submitting}
                                        >
                                            {submitting
                                                ? "Sending enquiry..."
                                                : "Submit Enquiry"}
                                        </button>

                                    </form>
                                </>
                            )}

                        </div>
                    )}

                    <p className="enquiry-note">
                        No payment required to send an enquiry.
                    </p>

                </aside>

            </section>

        </main>
    );
}

export default PGDetails;