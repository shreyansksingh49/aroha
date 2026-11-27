import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PGCard from "../components/PGCard";
import { getPGs } from "../services/api";

function Pgs() {
    const [searchParams] = useSearchParams();

    const initialLocation = searchParams.get("location") || "";
    const initialBudget = searchParams.get("budget") || "all";

    const [search, setSearch] = useState(initialLocation);
    const [budget, setBudget] = useState(initialBudget);
    const [type, setType] = useState("all");

    const [pgs, setPgs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

    const filteredPGs = pgs.filter((pg) => {
        const matchesLocation = pg.location
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesBudget =
            budget === "all" || pg.price <= Number(budget);

        const matchesType =
            type === "all" || pg.type === type;

        return matchesLocation && matchesBudget && matchesType;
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
                    onChange={(event) => setSearch(event.target.value)}
                />

                <select
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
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
                    onChange={(event) => setType(event.target.value)}
                >
                    <option value="all">All types</option>
                    <option value="Boys PG">Boys PG</option>
                    <option value="Girls PG">Girls PG</option>
                    <option value="Co-Living">Co-Living</option>
                </select>

            </div>

            {loading ? (
                <p className="results-count">
                    Loading properties...
                </p>
            ) : error ? (
                <p className="no-results">
                    {error} Please try again later.
                </p>
            ) : (
                <>
                    <p className="results-count">
                        {filteredPGs.length} properties found
                    </p>

                    <section className="pg-grid">
                        {filteredPGs.length > 0 ? (
                            filteredPGs.map((pg) => (
                                <PGCard key={pg.id} pg={pg} />
                            ))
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