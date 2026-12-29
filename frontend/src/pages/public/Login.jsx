import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import Input from "../../components/Input";
import Button from "../../components/Button";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await login(formData);
            const loggedInUser = response.user;

            if (loggedInUser.role === "admin") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                navigate("/user/dashboard", { replace: true });
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-12">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
                <h1 className="text-3xl font-bold text-slate-900">
                    Welcome Back
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Login to your AirVault account.
                </p>

                {error && (
                    <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <Button
                        type="submit"
                        label={loading ? "Logging in..." : "Login"}
                        disabled={loading}
                        className="w-full"
                    />
                </form>

                <p className="mt-6 text-center text-sm text-slate-600">
                    Don't have an account?
                    <Link to="/register" className="font-semibold text-blue-600">
                        Register
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default Login;
