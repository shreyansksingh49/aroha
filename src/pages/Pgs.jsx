import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import PGCard from "../components/PGCard";
import { getPGs } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { getHometownMatches } from "../services/residencyService";
import supabase from "../config/supabase";

function Pgs() {
    const [searchParams] = useSearchParams();

    const { user, profile } = useAuth();

    const initialLocation = searchParams.get("location") || "";
    const initialBudget = searchParams.get("budget") || "all";

    const [search, setSearch] = useState(initialLocation);
    const [budget, setBudget] = useState(initialBudget);
    const [type, setType] = useState("all");

    const [pgs, setPgs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [hometownOnly, setHometownOnly] = useState(false);
    const [hometown, setHometown] = useState("");
    const [matchedIds, setMatchedIds] = useState([]);
    const [matchingLoading, setMatchingLoading] = useState(false);
    const [matchingError, setMatchingError] = useState("");

    const isStudent =
        Boolean(user) &&
        profile?.id === user.id &&
        profile?.role === "student";

    useEffect(() => {
        let cancelled = false;

        async function loadPGs() {
            try {
                const data = await getPGs();

                if (!cancelled) {
                    setPgs(data);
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

        loadPGs();

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        let cancelled = false;

        setHometownOnly(false);
        setMatchedIds([]);
        setHometown("");
        setMatchingError("");
        setMatchingLoading(false);

        if (!isStudent) return;

        async function loadHometown() {
            setMatchingLoading(true);

            try {
                const { data, error } = await supabase
                    .from("profiles")
                    .select("hometown")
                    .eq("id", user.id)
                    .single();

                if (error) throw error;

                if (!cancelled) {
                    setHometown(data?.hometown || "");
                }

            } catch (error) {
                if (!cancelled) {
                    setMatchingError(
                        "Unable to load your hometown."
                    );
                }
            } finally {
                if (!cancelled) {
                    setMatchingLoading(false);
                }
            }
        }

        loadHometown();

        return () => {
            cancelled = true;
        };
    }, [user?.id, isStudent]);

    useEffect(() => {
        let cancelled = false;

        if (!isStudent || !hometownOnly || !hometown.trim()) {
            return;
        }

        async function loadMatches() {
            setMatchingLoading(true);
            setMatchingError("");
            setMatchedIds([]);

            try {
                const ids = await getHometownMatches();

                if (!cancelled) {
                    setMatchedIds(ids);
                }

            } catch (error) {
                if (!cancelled) {
                    setMatchingError(
                        "Unable to load hometown matches. Please try again."
                    );

                    setHometownOnly(false);
                }
            } finally {
                if (!cancelled) {
                    setMatchingLoading(false);
                }
            }
        }

        loadMatches();

        return () => {
            cancelled = true;
        };
    }, [user?.id, isStudent, hometownOnly, hometown]);

    function handleHometownFilter(event) {
        const enabled = event.target.checked;

        setHometownOnly(enabled);
        setMatchedIds([]);
        setMatchingError("");
        setMatchingLoading(enabled);
    }

    const matchingActive = isStudent && hometownOnly;

    const filteredPGs = pgs.filter((pg) => {
        const matchesLocation = pg.location
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesBudget =
            budget === "all" || pg.price <= Number(budget);

        const matchesType =
            type === "all" || pg.type === type;

        const matchesHometown =
            !matchingActive || matchedIds.includes(pg.id);

        return (
            matchesLocation &&
            matchesBudget &&
            matchesType &&
            matchesHometown
        );
    });

    return (
        <main className="pgs-page">

            <div className="page-header">
                <p className="eyebrow">EXPLORE YOUR OPTIONS</p>

                <h1>Find your perfect PG.</h1>

                <p>
                    Browse comfortable stays that fit your needs and budget.
                </p>
            </div>

            <div className="filters">

                <input
                    type="text"
                    placeholder="Search by location..."
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                />

                <select
                    value={budget}
                    onChange={(event) =>
                        setBudget(event.target.value)
                    }
                >
                    <option value="all">Any budget</option>
                    <option value="5000">Under ₹5,000</option>
                    <option value="6000">Under ₹6,000</option>
                    <option value="7000">Under ₹7,000</option>
                    <option value="8000">Under ₹8,000</option>
                    <option value="10000">Under ₹10,000</option>
                </select>

                <select
                    value={type}
                    onChange={(event) =>
                        setType(event.target.value)
                    }
                >
                    <option value="all">All types</option>
                    <option value="Boys PG">Boys PG</option>
                    <option value="Girls PG">Girls PG</option>
                    <option value="Co-Living">Co-Living</option>
                </select>

            </div>

            {(!user || isStudent) && (
                <section className="hometown-filter">

                    <div className="hometown-filter-info">

                        <div className="hometown-filter-icon">
                            🏡
                        </div>

                        <div>
                            <div className="hometown-filter-title">
                                <h3>Hometown Matching</h3>
                                <span className="hometown-exclusive">
                                    AROHA CONNECT
                                </span>
                            </div>

                            <p>
                                Find PGs with students from your hometown.
                            </p>

                            {isStudent && hometown && (
                                <span className="hometown-current">
                                    Your hometown: {hometown}
                                </span>
                            )}

                            {isStudent &&
                                !hometown &&
                                !matchingLoading && (
                                    <p className="hometown-current">
                                        Add your hometown through
                                        Hometown Connect on a property page.
                                    </p>
                                )}

                        </div>

                    </div>

                    {!user ? (
                        <Link
                            to="/login"
                            className="hometown-login-btn"
                        >
                            Login to Enable
                        </Link>
                    ) : (
                        <label className="hometown-switch">

                            <input
                                type="checkbox"
                                aria-label="Enable hometown matching"
                                checked={hometownOnly}
                                disabled={
                                    !hometown.trim() ||
                                    matchingLoading
                                }
                                onChange={handleHometownFilter}
                            />

                            <span className="hometown-slider"></span>

                        </label>
                    )}

                </section>
            )}

            {matchingError && isStudent && (
                <div className="auth-error">
                    {matchingError}
                </div>
            )}

            {loading ? (
                <p className="results-count">
                    Loading properties...
                </p>
            ) : error ? (
                <p className="no-results">
                    {error} Please try again later.
                </p>
            ) : matchingActive && matchingLoading ? (
                <p className="results-count">
                    Finding students from your hometown...
                </p>
            ) : (
                <>
                    <p className="results-count">
                        {filteredPGs.length} {filteredPGs.length === 1 ? "property" : "properties"} found

                        {matchingActive && (
                            <span className="hometown-results-label">
                                {" "}· Hometown matches
                            </span>
                        )}
                    </p>

                    <section className="pg-grid">

                        {filteredPGs.length > 0 ? (
                            filteredPGs.map((pg) => (
                                <PGCard
                                    key={pg.id}
                                    pg={pg}
                                    hometownMatch={
                                        matchingActive &&
                                        matchedIds.includes(pg.id)
                                    }
                                />
                            ))
                        ) : matchingActive ? (
                            <div className="hometown-empty">

                                <h3>No hometown matches found yet.</h3>

                                <p>
                                    No properties satisfy your current
                                    filters and hometown matching
                                    requirements.
                                </p>

                                <p>
                                    At least three other participating
                                    students from your hometown must
                                    register the same PG.
                                </p>

                                <button
                                    type="button"
                                    className="hometown-login-btn"
                                    onClick={() => {
                                        setHometownOnly(false);
                                        setMatchedIds([]);
                                        setMatchingError("");
                                        setMatchingLoading(false);
                                    }}
                                >
                                    Browse All PGs
                                </button>

                            </div>
                        ) : (
                            <p className="no-results">
                                No PGs match your search.
                                Try changing your filters.
                            </p>
                        )}

                    </section>
                </>
            )}

        </main>
    );
}

export default Pgs;