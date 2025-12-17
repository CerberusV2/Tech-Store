import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check local storage for persisted login for demo
        const savedUser = localStorage.getItem('techStoreUser');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (email, password) => {
        // Mock login logic
        if (password === 'password') { // Demo password check
            const newUser = {
                name: email.split('@')[0],
                email: email,
                id: Date.now()
            };
            setUser(newUser);
            localStorage.setItem('techStoreUser', JSON.stringify(newUser));
            return true;
        }
        return false;
    };

    const register = (name, email, password) => {
        // Mock register logic
        const newUser = { name, email, id: Date.now() };
        setUser(newUser);
        localStorage.setItem('techStoreUser', JSON.stringify(newUser));
        return true;
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem('techStoreUser');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};
