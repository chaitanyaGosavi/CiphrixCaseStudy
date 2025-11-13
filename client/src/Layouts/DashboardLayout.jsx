import Navbar from "../Components/Navbar";

const DashboardLayout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <Navbar />
            <main className="p-6 flex-1">{children}</main>
        </div>
    );
}

export default DashboardLayout