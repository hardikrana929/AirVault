import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import API from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore login after browser refresh
    useEffect(() => {
        const token = localStorage.getItem("airvault_token");

        if (!token) {
            setLoading(false);
            return;
        }

        const fetchUser = async () => {
            try {
                const response = await API.get("/auth/me");
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem("airvault_token");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    // Register
    const register = async (formData) => {
        const response = await API.post("/auth/register", formData);

        localStorage.setItem("airvault_token", response.data.token);
        setUser(response.data.user);

        return response.data;
    };

    // Login
    const login = async (formData) => {
        const response = await API.post("/auth/login", formData);

        localStorage.setItem("airvault_token", response.data.token);
        setUser(response.data.user);

        return response.data;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("airvault_token");
        setUser(null);
    };

    const value = {
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: Boolean(user),
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};
