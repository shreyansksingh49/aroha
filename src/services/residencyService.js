import supabase from "../config/supabase";

// Get the student's current residency
export async function getStudentResidency(studentId) {
    const { data, error } = await supabase
        .from("student_residencies")
        .select("*")
        .eq("student_id", studentId)
        .maybeSingle();

    if (error) throw error;

    return data;
}

// Register or update the student's current PG
export async function saveStudentResidency(
    studentId,
    pgId,
    matchingEnabled
) {
    const existingResidency =
        await getStudentResidency(studentId);

    const residency = {
        pg_id: pgId,
        matching_enabled: matchingEnabled
    };

    if (existingResidency) {
        const { data, error } = await supabase
            .from("student_residencies")
            .update(residency)
            .eq("student_id", studentId)
            .select()
            .single();

        if (error) throw error;

        return data;
    }

    const { data, error } = await supabase
        .from("student_residencies")
        .insert({
            student_id: studentId,
            ...residency
        })
        .select()
        .single();

    if (error) throw error;

    return data;
}

// Remove the student's registered residency
export async function removeStudentResidency(studentId) {
    const { error } = await supabase
        .from("student_residencies")
        .delete()
        .eq("student_id", studentId);

    if (error) throw error;
}

// Get properties with hometown matches
export async function getHometownMatches() {
    const { data, error } = await supabase
        .rpc("get_hometown_matches");

    if (error) throw error;

    return (data || []).map((item) => item.pg_id);
}

// Update the student's hometown
export async function updateStudentHometown(
    studentId,
    hometown
) {
    const cleanHometown = hometown
        .trim()
        .replace(/\s+/g, " ");

    if (!cleanHometown || cleanHometown.length > 100) {
        throw new Error("Please enter a valid hometown.");
    }

    const { data, error } = await supabase
        .from("profiles")
        .update({
            hometown: cleanHometown
        })
        .eq("id", studentId)
        .select("hometown")
        .single();

    if (error) throw error;

    return data;
}