const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function getPGs() {
    const response = await fetch(`${API_URL}/api/pgs`);

    if (!response.ok) {
        throw new Error("Failed to fetch PG listings.");
    }

    return response.json();
}

export async function getPGById(id) {
    const response = await fetch(`${API_URL}/api/pgs/${id}`);

    if (!response.ok) {
        throw new Error("Unable to fetch PG details.");
    }

    return response.json();
}