"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      let data;
      const text = await res.text();
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(res.ok ? "Invalid response from server" : `Server Error: ${res.status} ${res.statusText}`);
      }

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[24px] shadow-xl overflow-hidden border border-charcoal/5">
        <div className="p-8 md:p-10">
          <div className="text-center mb-10">
            <h1 className="font-display text-[32px] text-charcoal tracking-wide uppercase mb-2">
              Admin Portal
            </h1>
            <p className="text-[#867C7D] text-[12px] font-medium tracking-[0.05em]">
              Kanpur Architect Association
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-6 text-center border border-red-100 font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2.5">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={18} className="text-[#A89292]" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal text-sm focus:outline-none focus:border-[#867C7D]/30 focus:bg-white transition-all shadow-inner shadow-black/5"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#867C7D] tracking-[1.5px] uppercase mb-2.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-[#A89292]" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#F5F0EB] border border-transparent rounded-xl text-charcoal text-sm focus:outline-none focus:border-[#867C7D]/30 focus:bg-white transition-all shadow-inner shadow-black/5"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-charcoal text-white rounded-xl py-4 text-[12px] font-bold tracking-[1.5px] uppercase hover:bg-[#867C7D] transition-colors disabled:opacity-50 mt-6 shadow-md"
            >
              {loading ? "Authenticating..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
