import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  LayoutDashboard,
  Package,
  Car,
  Wrench,
  CreditCard,
  FileText,
  LogOut,
  User
} from "lucide-react";

function Header() {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // GET LOGGED USER
  const getLoggedUser = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/dashboard",
        { withCredentials: true }
      );

      setUser(res.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/logout",
        { withCredentials: true }
      );

      toast.success(res.data.message);
      setUser(null);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.error || "Logout failed");
    }
  };

  useEffect(() => {
    getLoggedUser();
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-lg">

      <div className="max-w-7xl mx-auto flex items-center justify-between p-5 flex-wrap">

        {/* LINKS */}
        <div className="flex gap-4 flex-wrap">

          <Link className="flex items-center gap-2 text-white font-semibold" to="/dashboard">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link className="flex items-center gap-2 text-white font-semibold" to="/package">
            <Package size={18} />
            Package
          </Link>

          <Link className="flex items-center gap-2 text-white font-semibold" to="/car">
            <Car size={18} />
            Car
          </Link>

          <Link className="flex items-center gap-2 text-white font-semibold" to="/servicePackage">
            <Wrench size={18} />
            Service
          </Link>

          <Link className="flex items-center gap-2 text-white font-semibold" to="/payment">
            <CreditCard size={18} />
            Payment
          </Link>

          <Link className="flex items-center gap-2 text-white font-semibold" to="/report">
            <FileText size={18} />
            Report
          </Link>

        </div>

      
        <div className="flex items-center gap-4">

          <div className="flex items-center gap-2 text-white font-bold">
            <User size={20} />
            <span>
              Welcome {user?.username || "User"}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

export default Header;