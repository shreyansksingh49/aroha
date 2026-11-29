import { Link } from "react-router-dom";

function PGCard({ pg, hometownMatch = false }) {
    return (
        <article className="pg-card">

            <Link
                to={`/pg/${pg.id}`}
                className="pg-card-image-link"
            >
                <div className="pg-card-image">

                    <img
                        src={pg.images?.[0]}
                        alt={pg.name}
                        loading="lazy"
                    />

                    <span className="pg-card-type">
                        {pg.type}
                    </span>

                    <span className="pg-card-rating">
                        ★ {pg.rating}
                    </span>

                </div>
            </Link>

            <div className="pg-card-content">

                <div className="pg-card-heading">
                    <div>
                        <h3>{pg.name}</h3>

                        <p className="pg-card-location">
                            📍 {pg.location}
                        </p>
                    </div>
                </div>

                {hometownMatch && (
                    <div className="hometown-match-indicator">
                        <span>🏡</span>

                        <span>
                            Hometown match available
                        </span>
                    </div>
                )}

                <div className="pg-card-meta">
                    <span>{pg.sharing}</span>

                    <span>
                        {pg.amenities?.length || 0} amenities
                    </span>
                </div>

                <div className="pg-card-divider"></div>

                <div className="pg-card-footer">

                    <div className="pg-card-price">

                        <strong>
                            ₹{pg.price.toLocaleString("en-IN")}
                        </strong>

                        <span>/ month</span>

                    </div>

                    <Link
                        to={`/pg/${pg.id}`}
                        className="pg-view-btn"
                    >
                        View Details →
                    </Link>

                </div>

            </div>
        </article>
    );
}

export default PGCard;