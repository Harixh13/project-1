import React, { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

/**
 * Robust JWT parser with UTF-8 decoding fallback
 */
// eslint-disable-next-line react-refresh/only-export-components
export const parseJwt = (token) => {
    try {
        return jwtDecode(token);
    } catch {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    }
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const [token, setToken] = useState(() => localStorage.getItem('token'));

    /**
     * Handles Google Identity Services (GSI) credential response containing JWT ID Token.
     * Decodes the JWT, extracts user info (name, email, picture), and stores auth state locally.
     */
    const handleCredentialResponse = (response) => {
        try {
            const idToken = typeof response === 'string' ? response : response?.credential;
            if (!idToken) {
                throw new Error("No credential ID token received from Google Identity Services");
            }

            const decoded = parseJwt(idToken);

            const userData = {
                name: decoded.name || decoded.given_name || 'User',
                email: decoded.email,
                picture: decoded.picture || null,
                sub: decoded.sub,
                interests: {},
                token: idToken
            };

            // Check if we have interests saved locally for this email
            const savedInterests = localStorage.getItem(`interests_${decoded.email}`);
            if (savedInterests) {
                userData.interests = JSON.parse(savedInterests);
            }

            setUser(userData);
            setToken(idToken);
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('token', idToken);

            if (userData.interests && Object.keys(userData.interests).length > 0) {
                localStorage.setItem('userInterests', JSON.stringify(userData.interests));
            }

            return userData;
        } catch (error) {
            console.error('Google Sign-In failed to process credential:', error);
            throw error;
        }
    };

    // Alias login to handleCredentialResponse
    const login = handleCredentialResponse;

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
        if (typeof window !== 'undefined' && window.google?.accounts?.id) {
            try {
                window.google.accounts.id.disableAutoSelect();
            } catch (err) {
                console.warn('Could not disable Google auto-select:', err);
            }
        }
        setUser(null);
        setToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('userInterests');
    };

    return (
        <AuthContext.Provider value={{ user, login, handleCredentialResponse, mockLogin, logout, token }}>
            {children}
        </AuthContext.Provider>
    );
};
