
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import pgs from "../data/pgs";

function PGDetails() {
    const { id } = useParams();
    const pg = pgs.find((item) => item.id === Number(id));

    const [activeImage, setActiveImage] = useState(0);
    const [showEnquiry, setShowEnquiry] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    if (!pg) {
        return (
            <main className="pg-details not-found">
                <h1>PG Not Found</h1>
                <Link to="/pgs" className="back-link">
                    ← Back to PG Listings
                </Link>
            </main>
        );
    }

    return (
        <main className="pg-details">

            <Link to="/pgs" className="back-link">
                ← Back to PG Listings
            </Link>

            <section className="details-header">
                <div>
                    <p className="details-eyebrow">
                        GHARSE / PROPERTY DETAILS
                    </p>
                    <h1>{pg.name}</h1>
                    <p className="details-location">
                        📍 {pg.location}
                    </p>
                </div>

                <div className="details-rating">
                    <span>★</span> {pg.rating} / 5
                </div>
            </section>

            {/* Interactive image gallery */}
            <section className="property-gallery">

                <div className="gallery-main">
                    <img
                        src={pg.images[activeImage]}
                        alt={`${pg.name} property`}
                    />
                </div>

                <div className="gallery-side">
                    {pg.images.map((image, index) => (
                        <button
                            key={image}
                            type="button"
                            className={`gallery-thumbnail ${
                                activeImage === index ? "active" : ""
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
                            <p className="details-category">{pg.type}</p>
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
                            {pg.amenities.map((amenity) => (
                                <div className="amenity-item" key={amenity}>
                                    <span>✓</span>
                                    {amenity}
                                </div>
                            ))}
                        </div>
                    </section>

                </div>

                <aside className="enquiry-card">

                    <p className="enquiry-label">MONTHLY RENT</p>

                    <div className="enquiry-price">
                        ₹{pg.price.toLocaleString("en-IN")}
                        <span>/ month</span>
                    </div>

                    <p className="enquiry-description">
                        Interested in this property? Send an enquiry to
                        get started.
                    </p>

                    <button
                        className="contact-btn"
                        onClick={() => {
                            setShowEnquiry(!showEnquiry);
                            setSubmitted(false);
                        }}
                    >
                        {showEnquiry
                            ? "Close Enquiry Form"
                            : "Contact Owner"}
                    </button>

                    {showEnquiry && (
                        <div className="enquiry-form-container">

                            {submitted ? (
                                <div className="success-message">
                                    <div className="success-icon">✓</div>
                                    <h3>Enquiry submitted!</h3>
                                    <p>
                                        Your enquiry has been recorded in
                                        this demo. Owner communication will
                                        be available once the backend is
                                        connected.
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

                                    <form onSubmit={handleSubmit}>
                                        <label htmlFor="enquiry-name">
                                            Your Name
                                        </label>
                                        <input
                                            id="enquiry-name"
                                            type="text"
                                            placeholder="Enter your name"
                                            required
                                        />

                                        <label htmlFor="enquiry-phone">
                                            Phone Number
                                        </label>
                                        <input
                                            id="enquiry-phone"
                                            type="tel"
                                            placeholder="10-digit mobile number"
                                            pattern="[0-9]{10}"
                                            title="Enter a valid 10-digit phone number"
                                            required
                                        />

                                        <label htmlFor="enquiry-message">
                                            Message
                                        </label>
                                        <textarea
                                            id="enquiry-message"
                                            placeholder="I'm interested in this PG..."
                                            rows="4"
                                            required
                                        />

                                        <button
                                            type="submit"
                                            className="form-submit-btn"
                                        >
                                            Submit Enquiry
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
