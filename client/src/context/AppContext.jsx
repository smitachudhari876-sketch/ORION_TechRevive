import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Firebase User object
    const [userData, setUserData] = useState(null); // Custom role data from Firestore
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                // Fetch user role and extra data from Firestore 'users' collection
                try {
                    const userDoc = await getDoc(doc(db, "users", currentUser.uid));
                    if (userDoc.exists()) {
                        setUserData(userDoc.data());
                    } else {
                        // Fallback or auto-create for testing if needed
                        console.warn("User profile not found in Firestore");
                        setUserData({ role: 'student', name: currentUser.email.split('@')[0] }); // Default fallback
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                }
            } else {
                setUserData(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = async (email, password) => {
        return await signInWithEmailAndPassword(auth, email, password);
    };

    const signUp = async (email, password, role, name) => {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Create user profile in Firestore
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            email: email,
            role: role,
            name: name || email.split('@')[0],
            createdAt: new Date().toISOString()
        });

        return user;
    };

    const logout = async () => {
        return await signOut(auth);
    };



    // Helper to get raw user role
    const userRole = userData?.role || null;

    return (
        <AppContext.Provider value={{
            user,
            userData,
            userRole,
            login,
            signUp,
            logout,
            loading
        }}>
            {!loading && children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
