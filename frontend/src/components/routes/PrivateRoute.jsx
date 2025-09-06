import { useState, useEffect } from "react";
import { useAuth } from "../../components/context/Auth";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import Spinner from "../Spinner";

export default function PrivateRoute({ roles = [] }) {
    const [ok, setOk] = useState(false);
    const [auth] = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const authCheck = async () => {
            if (!auth?.token) {
                navigate("/login");
                return;
            }

            try {
                const res = await axios.get(
                    "https://dummy-hms-api.com/api/v1/auth/doctor-auth",
                    {
                        headers: { Authorization: `Bearer ${auth.token}` },
                    }
                );

                if (res.data.ok) {
                    // If roles are specified, check user role
                    if (roles.length === 0 || roles.includes(auth.user.role)) {
                        setOk(true);
                    } else {
                        navigate("/login"); // role not allowed
                    }
                } else {
                    navigate("/login"); // not authenticated
                }
            } catch (err) {
                console.error(err);
                navigate("/login");
            }
        };

        authCheck();
    }, [auth, navigate, roles]);


    if (!ok) return <Spinner />;

    return <Outlet />;
}
