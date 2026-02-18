import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updatePassword, updateEmail } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import firebaseConfig from '../config/firebase.config';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Auth Functions
export const signInWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        return { user: result.user, error: null };
    } catch (error) {
        return { user: null, error: error.message };
    }
};

export const loginWithEmail = async (email, password) => {
    try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        return { user: result.user, error: null };
    } catch (error) {
        return { user: null, error: error.message };
    }
};

export const registerWithEmail = async (email, password) => {
    try {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        return { user: result.user, error: null };
    } catch (error) {
        return { user: null, error: error.message };
    }
};

export const logout = async () => {
    try {
        await signOut(auth);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

export const updateUserPassword = async (newPassword) => {
    try {
        const user = auth.currentUser;
        if (!user) throw new Error('No user logged in');
        await updatePassword(user, newPassword);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

export const updateUserEmail = async (newEmail) => {
    try {
        const user = auth.currentUser;
        if (!user) throw new Error('No user logged in');
        await updateEmail(user, newEmail);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

// Firestore Functions
export const createUserProfile = async (userId, userData) => {
    try {
        // Ensure photoURL is included if present in userData
        const profileData = {
            ...userData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        await setDoc(doc(db, 'users', userId), profileData);
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};

export const getUserProfile = async (userId) => {
    try {
        const docRef = doc(db, 'users', userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { data: docSnap.data(), error: null };
        } else {
            return { data: null, error: 'User profile not found' };
        }
    } catch (error) {
        return { data: null, error: error.message };
    }
};

export const updateUserProfile = async (userId, userData) => {
    try {
        await setDoc(doc(db, 'users', userId), {
            ...userData,
            updatedAt: new Date().toISOString()
        }, { merge: true });
        return { error: null };
    } catch (error) {
        return { error: error.message };
    }
};
