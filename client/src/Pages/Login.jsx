import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ThemeToggle from "../Components/ThemeToggle";
import { signin } from "../services/authService";



const Login = () => {
    const [form, setForm] = useState({ email: "", password: "", role: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await signin(form);

            // Save token & user info in localStorage
            localStorage.setItem("token", res.token);
            localStorage.setItem("user", JSON.stringify(res.user));

            navigate("/dashboard");
        } catch (err) {
            alert(err.response?.data?.message || "Login failed");
        }

    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 gap-5">
            <ThemeToggle />
            <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md">
                <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
                    Login to Your Account
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Email <span className="text-red-600 text-md font-semibold">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 dark:text-gray-300 rounded-md bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Password <span className="text-red-600 text-md font-semibold">*</span>
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 dark:text-gray-300 rounded-md bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Role <span className="text-red-600 text-md font-semibold">*</span>
                        </label>
                        <select
                            name="role"
                            value={form.role}
                            className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 dark:text-gray-300 rounded-md bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={handleChange}
                        >
                            <option className="border-gray-300 dark:border-gray-700 dark:bg-gray-700" value="User">User</option>
                            <option className="border-gray-300 dark:border-gray-700 dark:bg-gray-700" value="Admin">Admin</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-all"
                    >
                        Login
                    </button>
                </form>

                <p className="text-sm text-center text-gray-600 dark:text-gray-400 mt-4">
                    Don’t have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login
