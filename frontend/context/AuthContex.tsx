'use client';

import { createContext, useState, useEffect } from 'react';
import { setAccessToken, setTokenToUI } from '@/api/axios';
interface AuthContextType {
    token: string | null;
    setToken: (token: string | null) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvide({ children }: { children: any }) {
    const [token, setTokenUI] = useState<string | null>(null);

    const setToken = (t: string | null) => {
        setTokenUI(t);
        setAccessToken(t);
    };
    useEffect(() => {
        setTokenToUI((t) => setTokenUI(t));
    }, []);

    return (
        <AuthContext.Provider value={{ token, setToken }}>
            {children}
        </AuthContext.Provider>
    );
}
