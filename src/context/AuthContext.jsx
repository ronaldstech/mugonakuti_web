import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, getUserProfile, logout as firebaseLogout } from '../services/firebase.service';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setCurrentUser(user);

            if (user) {
                // Fetch user profile from Firestore
                const { data, error } = await getUserProfile(user.uid);
                if (data) {
                    setUserProfile(data);
                }
            } else {
                setUserProfile(null);
            }

            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const logout = async () => {
        await firebaseLogout();
        setCurrentUser(null);
        setUserProfile(null);
    };

    const refreshProfile = async () => {
        if (currentUser) {
            setLoading(true);
            const { data, error } = await getUserProfile(currentUser.uid);
            if (data) {
                setUserProfile(data);
            }
            setLoading(false);
        }
    };

    const value = {
        currentUser,
        userProfile,
        loading,
        logout,
        refreshProfile,
        isAuthenticated: !!currentUser
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
