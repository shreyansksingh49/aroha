import { createContext, useContext, useEffect, useState } from "react";
import supabase from "../config/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [profileError, setProfileError] = useState("");

    useEffect(() => {
        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((event, session) => {
                setUser(session?.user || null);
                setLoading(false);
            });

        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        let cancelled = false;

        async function loadProfile() {
            setProfile(null);
            setProfileError("");

            if (!user) return;

            const { data, error } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", user.id)
                .single();

            if (cancelled) return;

            if (error) {
                setProfileError(error.message);
                return;
            }

            setProfile(data);
        }

        loadProfile();

        return () => {
            cancelled = true;
        };
    }, [user?.id]);

    async function signup(fullName, email, password, role, hometown) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: window.location.origin,
                data: {
                    full_name: fullName,
                    role,
                    hometown
                }
            }
        });

        if (error) throw error;

        return data;
    }

    async function login(email, password) {
        const { data, error } =
            await supabase.auth.signInWithPassword({
                email,
                password
            });

        if (error) throw error;

        return data;
    }

    async function logout() {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                loading,
                profileError,
                signup,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}