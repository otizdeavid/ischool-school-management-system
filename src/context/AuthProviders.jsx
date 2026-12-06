
import { useCallback, useEffect, useMemo, useState, } from "react";

import AuthContext from "./AuthContext";

import { getCurrentSession, onAuthStateChange, signIn, signOut, signUp, } from "../services/authService";

import { getUserAccessData, } from "../services/userService";

const EMPTY_ARRAY = [];

const INITIAL_ACCESS_STATE = {
    userId: null,
    loading: false,
    error: null,
    data: null,
};

function AuthProviders({ children }) {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    const [accessState, setAccessState] = useState(
        INITIAL_ACCESS_STATE
    );

    const [accessRefreshKey, setAccessRefreshKey] = useState(0);

    const user = session?.user ?? null;
    const userId = user?.id ?? null;

    // Restore the Supabase authentication session.
    useEffect(() => {
        let mounted = true;
        let authEventReceived = false;

        const subscription = onAuthStateChange(
            (_event, newSession) => {
                authEventReceived = true;

                if (!mounted) return;

                setSession(newSession);
                setLoading(false);

                // Clear access data immediately after sign-out.
                if (!newSession) {
                    setAccessState(INITIAL_ACCESS_STATE);
                }
            }
        );

        async function initializeAuth() {
            try {
                const currentSession = await getCurrentSession();

                if (mounted && !authEventReceived) {
                    setSession(currentSession);
                }
            } catch (error) {
                console.error(
                    "Unable to restore authentication session:",
                    error
                );

                if (mounted && !authEventReceived) {
                    setSession(null);
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }

        initializeAuth();

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    // Load the authenticated user's access information.
    useEffect(() => {
        let active = true;

        if (!userId) {
            return () => {
                active = false;
            };
        }

        async function loadAccessData() {
            try {
                const data = await getUserAccessData(userId);

                if (active) {
                    setAccessState({
                        userId,
                        loading: false,
                        error: null,
                        data,
                    });
                }
            } catch (error) {
                console.error(
                    "Unable to load user access data:",
                    error
                );

                if (active) {
                    setAccessState({
                        userId,
                        loading: false,
                        error,
                        data: null,
                    });
                }
            }
        }

        loadAccessData();

        return () => {
            active = false;
        };
    }, [userId, accessRefreshKey]);

    // Expose only access data belonging to the current user.
    const currentAccessState = !userId
        ? INITIAL_ACCESS_STATE
        : accessState.userId === userId
            ? accessState
            : {
                userId,
                loading: true,
                error: null,
                data: null,
            };

    const profile =
        currentAccessState.data?.profile ?? null;

    const platformRoles =
        currentAccessState.data?.platformRoles ?? EMPTY_ARRAY;

    const schoolMemberships =
        currentAccessState.data?.schoolMemberships ?? EMPTY_ARRAY;

    // Platform access is based on the retrieved database role.
    const isPlatformSuperAdmin = platformRoles.some(
        (role) => role.slug === "super_admin"
    );

    // Refresh access data without exposing stale permissions.
    const refreshAccess = useCallback(() => {
        if (!userId) return;

        setAccessState({
            userId,
            loading: true,
            error: null,
            data: null,
        });

        setAccessRefreshKey((current) => current + 1);
    }, [userId]);

    // Keep the context value stable between unrelated renders.
    const value = useMemo(
        () => ({
            session,
            user,

            loading,

            accessLoading: currentAccessState.loading,
            accessError: currentAccessState.error,

            profile,
            platformRoles,
            schoolMemberships,

            isPlatformSuperAdmin,

            refreshAccess,

            signUp,
            signIn,
            signOut,
        }),
        [
            session,
            user,
            loading,
            currentAccessState.loading,
            currentAccessState.error,
            profile,
            platformRoles,
            schoolMemberships,
            isPlatformSuperAdmin,
            refreshAccess,
        ]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProviders;
