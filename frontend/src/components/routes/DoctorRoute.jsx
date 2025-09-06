import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import { Outlet, Navigate } from "react-router-dom";
import axios from "axios";
import Spinner from "../components/Spinner";

export default function DoctorRoute() {
    const [ok, setOk] = useState(false);
    const [loading, setLoading] = useState(true);
    const [auth] = useAuth();

    useEffect(() => {
        const authCheck = async () => {
            try {
                const res = await axios.get("https://dummy-hms-api.com/api/v1/auth/doctor-auth", {
                    headers: { Authorization: `Bearer ${auth?.token}` },
                });
                setOk(res.data.ok);
            } catch {
                setOk(false);
            } finally {
                setLoading(false);
            }
        };

        if (auth?.token) authCheck();
        else setLoading(false);
    }, [auth?.token]);

    if (loading) return <Spinner />;
    return ok ? <Outlet /> : <Navigate to="/login" />;
}