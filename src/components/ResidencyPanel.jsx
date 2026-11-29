import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

import {
    getStudentResidency,
    saveStudentResidency,
    removeStudentResidency,
    updateStudentHometown
} from "../services/residencyService";

function ResidencyPanel({ pg }) {
    const { user, profile } = useAuth();

    const [hometown, setHometown] = useState(
        profile?.hometown || ""
    );

    const [residency, setResidency] = useState(null);
    const [consent, setConsent] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadResidency() {
            setLoading(true);
            setError("");

            try {
                const data = await getStudentResidency(user.id);

                if (!cancelled) {
                    setResidency(data);
                    setConsent(
                        data?.pg_id === pg.id &&
                        data?.matching_enabled === true
                    );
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

        loadResidency();

        return () => {
            cancelled = true;
        };
    }, [user.id, pg.id]);

    const isCurrentPG = residency?.pg_id === pg.id;

    async function handleSave(event) {
        event.preventDefault();

        if (saving || loading) return;

        setError("");
        setSuccess("");

        if (!hometown.trim()) {
            setError("Please enter your hometown.");
            return;
        }

        if (!consent) {
            setError(
                "Please provide consent to enable hometown matching."
            );
            return;
        }

        if (residency && !isCurrentPG) {
            const confirmed = window.confirm(
                "This will replace your previously registered PG. Continue?"
            );

            if (!confirmed) return;
        }

        setSaving(true);

        try {
            const updatedProfile = await updateStudentHometown(
                user.id,
                hometown
            );

            const data = await saveStudentResidency(
                user.id,
                pg.id,
                true
            );

            setHometown(updatedProfile.hometown);
            setResidency(data);

            setSuccess(
                "Your stay is registered. Hometown matching is enabled!"
            );

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    async function handleRemove() {
        if (saving) return;

        const confirmed = window.confirm(
            "Remove your registered stay and disable hometown matching participation?"
        );

        if (!confirmed) return;

        setSaving(true);
        setError("");
        setSuccess("");

        try {
            await removeStudentResidency(user.id);

            setResidency(null);
            setConsent(false);

            setSuccess(
                "Your stay has been removed from hometown matching."
            );

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="residency-panel">

            <p className="eyebrow">
                HOMETOWN CONNECT
            </p>

            <h3>Find familiar faces.</h3>

            <p className="residency-description">
                Help students from your hometown discover
                accommodation where familiar communities exist.
            </p>

            {loading ? (
                <p>Checking your registered stay...</p>
            ) : (
                <>
                    {isCurrentPG && (
                        <div className="residency-active">
                            ✓ Your current registered PG
                        </div>
                    )}

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="residency-active">
                            {success}
                        </div>
                    )}

                    <form
                        className="residency-form"
                        onSubmit={handleSave}
                    >

                        <label htmlFor="residency-hometown">
                            Your hometown
                        </label>

                        <input
                            id="residency-hometown"
                            type="text"
                            placeholder="e.g. Sonbhadra, Uttar Pradesh"
                            value={hometown}
                            onChange={(event) =>
                                setHometown(event.target.value)
                            }
                            maxLength={100}
                            disabled={saving}
                            required
                        />

                        <strong>
                            Already living in this PG?
                        </strong>

                        <p className="residency-description">
                            Register this property only if it is
                            your current place of residence.
                            Your stay is self-reported and not
                            independently verified.
                        </p>

                        <label className="residency-consent">

                            <input
                                type="checkbox"
                                checked={consent}
                                disabled={saving}
                                onChange={(event) =>
                                    setConsent(event.target.checked)
                                }
                            />

                            <span>
                                I voluntarily agree to use my hometown
                                and current PG for group-based matching.
                                My name and contact details will not be
                                displayed through this feature.
                            </span>

                        </label>

                        <button
                            type="submit"
                            className="auth-submit-btn"
                            disabled={saving || !consent}
                        >
                            {saving
                                ? "Saving..."
                                : isCurrentPG
                                    ? "Update My Stay"
                                    : "Register My Stay"}
                        </button>

                    </form>

                    {residency && (
                        <button
                            type="button"
                            className="residency-remove-btn"
                            onClick={handleRemove}
                            disabled={saving}
                        >
                            Remove My Registered Stay
                        </button>
                    )}

                    <p className="residency-privacy">
                        Participation is optional. You can remove
                        your registered stay at any time.
                        Matches are displayed only when at least
                        three other participating students share
                        your hometown.
                    </p>
                </>
            )}

        </section>
    );
}

export default ResidencyPanel;