import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function RequireAuth({ children }) {
    const token = useContext(AuthContext).token;

    if (token !== "1234") {
        return <Navigate to="/login" replace />;
    }
    return children;
}
