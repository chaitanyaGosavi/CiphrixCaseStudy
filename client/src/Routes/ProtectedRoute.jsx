import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const user = localStorage.getItem("user"); // basic auth check

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;

}

export default ProtectedRoute
