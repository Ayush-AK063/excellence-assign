"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { subscribeAuth, getAuthSnapshot, getAuthServerSnapshot, logout } from "@/lib/auth";
import toast from "react-hot-toast";

export default function Navbar() {
  // Subscribe to auth store for hydration-safe, immediate updates
  const user = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getAuthServerSnapshot
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <Link href="/dashboard" className="text-xl font-bold text-blue-600">
          KnowledgeHub
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {user && (
            <Link href="/dashboard" className="text-gray-700 hover:text-black">
              Dashboard
            </Link>
          )}

          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                <span className="font-medium">{user.name || user.email}</span>
                <span className="text-gray-500 text-xs bg-gray-300 px-2 py-0.5 rounded">
                  {user.role}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 bg-white border shadow-lg rounded-lg w-40">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-gray-700 hover:text-black">
                Login
              </Link>
              <Link
                href="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <button
          className="md:hidden p-2 border rounded-lg"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
}
