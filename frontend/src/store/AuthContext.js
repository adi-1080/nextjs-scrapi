"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Cookies from "js-cookie";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(null);
    
    const router = useRouter();

    useEffect(() => {
        const storedUser = Cookies.get("user");

        if(storedUser){
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData, jwt) => {
        Cookies.set("jwt", jwt);

        Cookies.set("user", JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        Cookies.remove("jwt");

        Cookies.remove("user");
        setUser(null);
        router.push("/signin");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                loading,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => useContext(AuthContext);