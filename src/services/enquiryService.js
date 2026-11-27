import supabase from "../config/supabase";

export async function createEnquiry(enquiry) {
    const { data, error } = await supabase
        .from("enquiries")
        .insert(enquiry)
        .select()
        .single();

    if (error) throw error;

    return data;
}

export async function getStudentEnquiries(studentId) {
    const { data, error } = await supabase
        .from("enquiries")
        .select("*, pgs(id, name, location, price)")
        .eq("student_id", studentId)
        .order("created_at", { ascending: false });

    if (error) throw error;

    return data;
}

export async function getOwnerEnquiries(ownerId) {
    const { data, error } = await supabase
        .from("enquiries")
        .select("*, pgs!inner(id, name, location, owner_id)")
        .eq("pgs.owner_id", ownerId)
        .order("created_at", { ascending: false });

    if (error) throw error;

    return data;
}

export async function updateEnquiryStatus(enquiryId, status) {
    if (!["accepted", "rejected"].includes(status)) {
        throw new Error("Invalid enquiry status.");
    }

    const { data, error } = await supabase
        .from("enquiries")
        .update({ status })
        .eq("id", enquiryId)
        .select()
        .single();

    if (error) throw error;

    return data;
}