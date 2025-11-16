import { Navigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

export default function ProtectedRoute({ children }) {
  let res;
  useEffect(() => {
    const fetch = async () => {
      res = await axios.get("http://localhost:5000/api/auth/me");
       console.log(res)
    };
    fetch();
  }, []);

  if (!res?.data?.user) {
   
    return <Navigate to="/auth" replace />;
  } else return children;
}
