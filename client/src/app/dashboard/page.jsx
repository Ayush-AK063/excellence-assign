"use client";

import { useState, useEffect, useCallback } from "react";
import api from "@/lib/api";
import Link from "next/link";
import toast from "react-hot-toast";
import { getUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  // Auth guard: only allow when logged in
  useEffect(() => {
    const u = getUser();
    if (!u) {
      router.replace("/login");
      return;
    }
    setAuthorized(true);
  }, [router]);

  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Load articles (only after authorized)
  const load = useCallback(async () => {
    try {
      const res = await api.get("/articles", {
        params: search ? { search } : {},
      });
      setArticles(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load articles");
    }
    setLoading(false);
  }, [search]);

  useEffect(() => {
    if (!authorized) return;
    (async () => await load())();
  }, [load, authorized]);

  if (!authorized) {
    // Prevent flicker and API calls while redirecting
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Articles</h1>

        <Link
          href="/articles/new"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ➕ New Article
        </Link>
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-6">
        <input
          className="flex-1 p-3 border border-gray-300 rounded-lg"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={load}
          className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900 transition"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-600">Loading articles...</p>
      )}

      {/* Empty */}
      {!loading && articles.length === 0 && (
        <p className="text-gray-500 text-center">No articles found.</p>
      )}

      {/* Articles List */}
      <div className="space-y-4">
        {articles.map((a) => (
          <div key={a._id} className="p-4 bg-white rounded-lg shadow flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Link href={`/articles/${a._id}`} className="text-xl font-semibold hover:underline">
                {a.title}
              </Link>
              <span className="text-sm text-gray-500">
                {new Date(a.createdAt).toLocaleString()}
              </span>
            </div>
            <p className="text-gray-700 line-clamp-2">{a.content}</p>
            <div className="flex gap-2 flex-wrap">
              {a.tags.map((t) => (
                <span key={t} className="text-xs bg-gray-200 px-2 py-1 rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
