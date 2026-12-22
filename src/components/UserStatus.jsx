"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const UserStatus = () => {
  const router = useRouter();

  // We use state so the component "re-renders" once the browser loads
  const [user, setUser] = useState({
    isAuth: false,
    name: "",
  });

  // This useEffect ONLY runs in the browser
  useEffect(() => {
    const getCookie = (name) => {
      if (typeof document === "undefined") return null; // Safety check
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop().split(";").shift();
      return null;
    };

    const isAuth = getCookie("user_auth") === "true";
    const name = getCookie("user_name");

    setUser({
      isAuth: isAuth,
      name: name || "",
    });
  }, []);

  const handleLogout = () => {
    const expiry = "; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie = "user_auth=" + expiry;
    document.cookie = "user_name=" + expiry;
    document.cookie = "user_email=" + expiry;

    console.log("Logged out. Cookies cleared.");
    window.location.href = "/";
  };

  return (
    <div className="p-4 border-b">
      {user.isAuth ? (
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          <span>Welcome, {user.name}</span>
          <button
            onClick={handleLogout}
            className="ml-4 bg-red-500 text-white px-2 py-1 rounded text-sm"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
          <span>Not Logged In</span>
          <button
            onClick={() => router.push("/login")}
            className="ml-4 bg-blue-500 text-white px-2 py-1 rounded text-sm"
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default UserStatus;
