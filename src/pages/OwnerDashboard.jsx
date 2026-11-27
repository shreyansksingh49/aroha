import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import supabase from "../config/supabase";

const emptyForm = {
    name: "",
    location: "",
    price: "",
    type: "Boys PG",
    sharing: "Double Sharing",
    description: "",
    amenities: "",
    images: ""
};

function OwnerDashboard() {
    const { user, profile, loading, profileError } = useAuth();

    const [listings, setListings] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function loadListings(ownerId) {
        setFetching(true);

        const { data, error } = await supabase
            .from("pgs")
            .select("*")
            .eq("owner_id", ownerId)
            .order("id", { ascending: false });

        if (error) {
            setError(error.message);
        } else {
            setListings(data);
        }

        setFetching(false);
    }

    useEffect(() => {
        if (user && profile?.role === "owner") {
            loadListings(user.id);
        }
    }, [user?.id, profile?.role]);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function resetForm() {
        setForm(emptyForm);
        setEditingId(null);
        setShowForm(false);
    }

    function handleEdit(pg) {
        setForm({
            name: pg.name,
            location: pg.location,
            price: String(pg.price),
            type: pg.type,
            sharing: pg.sharing,
            description: pg.description,
            amenities: pg.amenities.join(", "),
            images: pg.images.join(", ")
        });

        setEditingId(pg.id);
        setShowForm(true);
        setError("");
        setSuccess("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setSaving(true);
        setError("");
        setSuccess("");

        try {
            const listing = {
                name: form.name.trim(),
                location: form.location.trim(),
                price: Number(form.price),
                type: form.type,
                sharing: form.sharing,
                description: form.description.trim(),
                amenities: form.amenities
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                images: form.images
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean)
            };

            if (
                !listing.name ||
                !listing.location ||
                !listing.description ||
                !Number.isSafeInteger(listing.price) ||
                listing.price <= 0
            ) {
                throw new Error("Please enter valid property details.");
            }

            if (listing.images.some((image) => {
                try {
                    return new URL(image).protocol !== "https:";
                } catch {
                    return true;
                }
            })) {
                throw new Error("Please enter valid HTTPS image URLs.");
            }

            let result;

            if (editingId !== null) {
                result = await supabase
                    .from("pgs")
                    .update(listing)
                    .eq("id", editingId)
                    .eq("owner_id", user.id)
                    .select("id")
                    .single();
            } else {
                result = await supabase
                    .from("pgs")
                    .insert({
                        ...listing,
                        owner_id: user.id
                    })
                    .select("id")
                    .single();
            }

            if (result.error) throw result.error;

            setSuccess(
                editingId !== null
                    ? "Property updated successfully!"
                    : "Property added successfully!"
            );

            resetForm();
            await loadListings(user.id);

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this property? Its enquiries will also be deleted."
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        const { error } = await supabase
            .from("pgs")
            .delete()
            .eq("id", id)
            .eq("owner_id", user.id)
            .select("id")
            .single();

        if (error) {
            setError(error.message);
            return;
        }

        if (editingId === id) resetForm();

        setSuccess("Property deleted successfully!");
        await loadListings(user.id);
    }

    if (loading) {
        return <main className="dashboard-page">Loading...</main>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (profileError) {
        return (
            <main className="dashboard-page">
                Unable to load profile: {profileError}
            </main>
        );
    }

    if (!profile) {
        return <main className="dashboard-page">Loading profile...</main>;
    }

    if (profile.role !== "owner") {
        return (
            <main className="dashboard-page">
                <h1>Owner access required.</h1>
                <p>This dashboard is only available to PG owners.</p>
                <Link to="/pgs" className="back-link">
                    Browse properties
                </Link>
            </main>
        );
    }

    const totalRent = listings.reduce(
        (total, pg) => total + pg.price,
        0
    );

    return (
        <main className="dashboard-page">

            <div className="dashboard-header">
                <div>
                    <p className="eyebrow">OWNER WORKSPACE</p>

                    <h1>Welcome, {profile.full_name}.</h1>

                    <p>Manage your properties in one place.</p>
                </div>

                <button
                    className="dashboard-add-btn"
                    onClick={() => {
                        if (showForm) {
                            resetForm();
                        } else {
                            setShowForm(true);
                        }
                    }}
                >
                    {showForm ? "Close Form" : "+ Add Property"}
                </button>
            </div>

            <section className="dashboard-stats">

                <div className="dashboard-stat">
                    <p>Total Properties</p>
                    <h2>{listings.length}</h2>
                </div>

                <div className="dashboard-stat">
                    <p>Active Listings</p>
                    <h2>{listings.length}</h2>
                </div>

                <div className="dashboard-stat">
                    <p>Combined Listed Rent</p>
                    <h2>₹{totalRent.toLocaleString("en-IN")}</h2>
                </div>

            </section>

            {error && (
                <div className="auth-error">{error}</div>
            )}

            {success && (
                <div className="dashboard-success">{success}</div>
            )}

            {showForm && (
                <section className="dashboard-form-card">

                    <h2>
                        {editingId !== null
                            ? "Edit Property"
                            : "Add a New Property"}
                    </h2>

                    <form
                        className="dashboard-form"
                        onSubmit={handleSubmit}
                    >

                        <label>Property Name</label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter PG name"
                            required
                        />

                        <label>Location</label>
                        <input
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                            placeholder="Area, City"
                            required
                        />

                        <label>Monthly Rent (₹)</label>
                        <input
                            name="price"
                            type="number"
                            min="1"
                            step="1"
                            value={form.price}
                            onChange={handleChange}
                            required
                        />

                        <label>Accommodation Type</label>
                        <select
                            name="type"
                            value={form.type}
                            onChange={handleChange}
                        >
                            <option>Boys PG</option>
                            <option>Girls PG</option>
                            <option>Co-Living</option>
                        </select>

                        <label>Room Sharing</label>
                        <select
                            name="sharing"
                            value={form.sharing}
                            onChange={handleChange}
                        >
                            <option>Single Sharing</option>
                            <option>Double Sharing</option>
                            <option>Triple Sharing</option>
                        </select>

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows="4"
                            required
                        />

                        <label>Amenities (comma separated)</label>
                        <input
                            name="amenities"
                            value={form.amenities}
                            onChange={handleChange}
                            placeholder="Wi-Fi, AC, Food, Laundry"
                        />

                        <label>Image URLs (comma separated)</label>
                        <textarea
                            name="images"
                            value={form.images}
                            onChange={handleChange}
                            placeholder="https://..."
                            rows="3"
                        />

                        <button
                            className="auth-submit-btn"
                            type="submit"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : editingId !== null
                                    ? "Save Changes"
                                    : "Publish Property"}
                        </button>

                    </form>

                </section>
            )}

            <section className="dashboard-listings">

                <h2>Your Properties</h2>

                {fetching ? (
                    <p>Loading properties...</p>
                ) : listings.length === 0 ? (
                    <div className="dashboard-empty">
                        <h3>No properties yet.</h3>
                        <p>Add your first PG listing to get started.</p>
                    </div>
                ) : (
                    <div className="owner-property-grid">

                        {listings.map((pg) => (
                            <article
                                className="owner-property-card"
                                key={pg.id}
                            >

                                {pg.images?.[0] && (
                                    <img
                                        src={pg.images[0]}
                                        alt={pg.name}
                                    />
                                )}

                                <div className="owner-property-content">

                                    <h3>{pg.name}</h3>

                                    <p>{pg.location}</p>

                                    <p>{pg.type} · {pg.sharing}</p>

                                    <strong>
                                        ₹{pg.price.toLocaleString("en-IN")}
                                        / month
                                    </strong>

                                    <div className="owner-property-actions">

                                        <Link to={`/pg/${pg.id}`}>
                                            View
                                        </Link>

                                        <button
                                            onClick={() => handleEdit(pg)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(pg.id)}
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </article>
                        ))}

                    </div>
                )}

            </section>

        </main>
    );
}

export default OwnerDashboard;