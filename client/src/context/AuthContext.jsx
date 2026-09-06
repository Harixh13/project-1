import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';
import { googleLogout } from '@react-oauth/google';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const [token, setToken] = useState(() => localStorage.getItem('token'));

    const login = async (googleResponse) => {
        try {
            // Client-side only: Fetch user info directly from Google
            const userInfoResponse = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${googleResponse.access_token}` }
            });

            const googleUser = userInfoResponse.data;

            const userData = {
                name: googleUser.name,
                email: googleUser.email,
                picture: googleUser.picture,
                interests: {}, // Default empty, or load from local storage if previously saved
                token: googleResponse.access_token
            };

            // Check if we have interests saved locally for this email
            const savedInterests = localStorage.getItem(`interests_${googleUser.email}`);
            if (savedInterests) {
                userData.interests = JSON.parse(savedInterests);
            }

            setUser(userData);
            setToken(googleResponse.access_token);
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('token', googleResponse.access_token);

            // Sync interests to general storage key for simplicity if needed
            if (userData.interests) {
                localStorage.setItem('userInterests', JSON.stringify(userData.interests));
            }

        } catch (error) {
            console.error('Login Failed', error);
            throw error;
        }
    };

    const mockLogin = () => {
        const dummyUser = {
            name: "Demo User",
            email: "demo@edunav.com",
            picture: null
        };
        setUser(dummyUser);
        localStorage.setItem('user', JSON.stringify(dummyUser));
    };

    const logout = () => {
        googleLogout();
        setUser(null);
        setToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('userInterests'); // Reset quiz status on logout
    };

    return (
        <AuthContext.Provider value={{ user, login, mockLogin, logout, token }}>
            {children}
        </AuthContext.Provider>
    );
};
