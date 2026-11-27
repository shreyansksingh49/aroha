import { Link } from "react-router-dom";
import SearchBox from "../components/SearchBox";

function Home() {
    return (
        <main className="home-page">

            <section className="hero">
                <div className="hero-content">

                    <p className="eyebrow">
                        YOUR HOME AWAY FROM HOME
                    </p>

                    <h1>
                        Find a place that
                        <br />
                        <span>feels like home.</span>
                    </h1>

                    <p className="hero-description">
                        Discover comfortable PGs and rooms that
                        match your budget, location and lifestyle.
                    </p>

                    <SearchBox />

                    <p className="hero-note">
                        Find your space. Feel at home.
                    </p>

                </div>
            </section>

            {/* About Section */}

            <section className="aroha-about" id="about">

                <div className="about-heading">

                    <p className="about-label">
                        ABOUT AROHA
                    </p>

                    <h2>
                        Finding a home shouldn't be complicated.
                    </h2>

                    <p className="about-description">
                        Aroha is a student-focused accommodation
                        platform that makes finding the right PG
                        easier, smarter and more convenient.
                        We bring students and property owners
                        together in one place.
                    </p>

                </div>

                <div className="about-features">

                    <div className="about-feature-card">

                        <svg viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true">

                            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="3" />

                        </svg>

                        <h3>Find Your Space</h3>

                        <p>
                            Discover PGs and rooms in your
                            preferred location with easy
                            search and filtering.
                        </p>

                    </div>

                    <div className="about-feature-card">

                        <svg viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true">

                            <rect x="3" y="5" width="18"
                                height="14" rx="3" />
                            <path d="M21 10h-6a2 2 0 0 0 0 4h6" />

                        </svg>

                        <h3>Stay Within Budget</h3>

                        <p>
                            Explore accommodation options
                            that match your budget and
                            lifestyle preferences.
                        </p>

                    </div>

                    <div className="about-feature-card">

                        <svg viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true">

                            <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />

                        </svg>

                        <h3>Smarter Search</h3>

                        <p>
                            Get accommodation recommendations
                            based on your preferences with
                            our intelligent Alpha AI assistant.
                        </p>

                    </div>

                </div>

            </section>

            {/* Footer */}

            <footer className="aroha-footer">

                <div className="footer-content">

                    <div className="footer-brand">

                        <Link to="/" className="logo">
                            Aro<span>ha</span>
                        </Link>

                        <p>Your home away from home.</p>

                        <p>
                            Making student accommodation
                            simpler, one search at a time.
                        </p>

                    </div>

                    <div className="footer-links">

                        <h4>Explore</h4>

                        <Link to="/">Home</Link>

                        <Link to="/pgs">Find a PG</Link>

                        <Link to="/list-your-pg">
                            List Your PG
                        </Link>

                    </div>

                    <div className="footer-links">

                        <h4>About</h4>

                        <a href="#about">
                            Our Purpose
                        </a>

                        <a
                            href="https://github.com/shreyansksingh49/aroha"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub Repository
                        </a>

                    </div>

                </div>

                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} Aroha.
                        Built by students, for students.
                    </p>

                    <p>
                        An academic project.
                        Demo listings are for illustrative purposes.
                    </p>

                </div>

            </footer>

        </main>
    );
}

export default Home;