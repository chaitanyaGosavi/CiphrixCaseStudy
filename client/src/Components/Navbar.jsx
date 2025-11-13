import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { LogOut } from "iconoir-react";


const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="h-[7vh] bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6">
      <h1 className="text-lg sm:text-2xl font-bold">Ciphrix Task Dashboard</h1>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 px-4 py-2 bg-red-500 hover:bg-red-800 text-white rounded-lg"
        >
          <LogOut className="w-5 h-5 font-bold" />
        <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar

