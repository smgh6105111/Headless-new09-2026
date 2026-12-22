"use client";

import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    console.log("Attempting login for:", username);

    try {
      const response = await fetch(
        "http://localhost:10022/wp-json/jwt-auth/v1/token",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        },
      );

      // پاسخ را فقط یک بار بخوان
      const data = await response.json();

      console.log("WordPress Response:", data);

      if (!response.ok) {
        console.error("Login failed:", data.message);
        alert(`Login Failed: ${data.message}`);
        return;
      }

      if (!data.token) {
        throw new Error("WordPress did not return a JWT token.");
      }

      // ذخیره توکن واقعی JWT
      document.cookie = `wp_token=${encodeURIComponent(
        data.token,
      )}; Path=/; SameSite=Lax`;

      document.cookie = "user_auth=true; Path=/; SameSite=Lax";

      document.cookie = `user_name=${encodeURIComponent(
        data.user_display_name || data.user_nicename || username,
      )}; Path=/; SameSite=Lax`;

      document.cookie = `user_email=${encodeURIComponent(
        data.user_email || "",
      )}; Path=/; SameSite=Lax`;

      console.log("Cookies after login:", document.cookie);

      // بعد از ذخیره کوکی‌ها صفحه را دوباره بارگذاری کن
      window.location.href = "/";
    } catch (error) {
      console.error("Network Error:", error);
      alert(`Connection Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#040b14]">
      <form
        onSubmit={handleLogin}
        className="w-80 rounded border bg-white p-8 shadow-lg"
      >
        <h1 className="mb-4 text-center text-2xl font-bold">Real Login</h1>

        <input
          type="text"
          placeholder="WP Username"
          className="mb-4 w-full rounded border p-2 text-black"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="WP Password"
          className="mb-4 w-full rounded border p-2 text-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full rounded p-2 text-white ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Connecting..." : "Login to WordPress"}
        </button>
      </form>
    </div>
  );
}
