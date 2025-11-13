import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ThemeToggle from "../Components/ThemeToggle";
import { signupUser } from "../services/authService";


const Signup = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "User", // default
    });
    const navigate = useNavigate();

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signupUser(form);
            navigate("/login");
        } catch (err) {
            console.log(err.response?.data?.message || "Signup failed");
            alert(err.response?.data?.message || "Signup failed")
        }
    };

    return (
        <div className="min-h-screen flex flex-col gap-5 items-center justify-center bg-gray-100 dark:bg-gray-900">
            <ThemeToggle />
            <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md">
                <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
                    Create an Account
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Name <span className="text-red-600 text-md font-semibold">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 dark:text-gray-300 rounded-md bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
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
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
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
                        Sign Up
                    </button>
                </form>

                <p className="text-sm text-center text-gray-600 dark:text-gray-400 mt-4">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );

}

export default Signup
