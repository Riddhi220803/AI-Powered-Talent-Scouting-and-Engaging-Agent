import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { requestJson } from "../utils/api";

export default function Magic() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const token = params.get("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    requestJson(`/auth/verify?token=${token}`)
      .then(data => {
        localStorage.setItem("token", data.token);
        login(data.email);
        navigate("/discover", { replace: true });
      })
      .catch((err) => {
        alert(err.message || "Invalid or expired link");
        navigate("/login", { replace: true });
      });
  }, [params, navigate, login]);

  return <p>Logging you in...</p>;
}
