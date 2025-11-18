"use client";

import { useCallback, useEffect, useState } from "react";
import api from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import { getUser } from "@/lib/auth";
import Link from "next/link";
import toast from "react-hot-toast";

export default function ViewArticle() {
  const params = useParams();
  const id = params?.id ?? params?.Id; // support both [id] and [Id] folder names
  const router = useRouter();
  const user = getUser();

  const [article, setArticle] = useState(null);
  const [summarizing, setSummarizing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  // Load article
  const load = useCallback(async () => {
    try {
      const res = await api.get(`/articles/${id}`);
      setArticle(res.data);
    } catch (err) {
      toast.error("Failed to load article");
      console.error(err);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    (async () => await load())();
  }, [id, load]);

  // Summarize using GEMINI only
  const summarize = async () => {
    try {
      setSummarizing(true);
      const res = await api.post(`/articles/${id}/summarize`);
      setArticle(res.data.article);
      toast.success("Summary created!");
    } catch (err) {
      console.error(err);
      toast.error("Summarization failed");
    }
    setSummarizing(false);
  };

  const deleteArticle = async () => {
    if (!id) return;
    const ok = window.confirm("Are you sure you want to delete this article?");
    if (!ok) return;

    setDeleting(true);
    try {
      await api.delete(`/articles/${id}`);
      toast.success("Article deleted");
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete article");
    }
    setDeleting(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh] text-gray-600">
        Loading article...
      </div>
    );
  }

  if (!article) {
    return <p className="text-center text-gray-500">Article not found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md p-8 rounded-lg">
      <h1 className="text-3xl font-bold mb-2">{article.title}</h1>

      <p className="text-gray-600 mb-6">
        <strong>By:</strong> {article.createdBy?.name || article.createdBy?.email}
      </p>

      <h3 className="text-xl font-semibold mb-2">Content</h3>
      <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">
        {article.content}
      </pre>

      <h3 className="text-xl font-semibold mt-6 mb-2">Summary</h3>
      <p className="bg-gray-50 p-4 rounded min-h-[80px]">
        {article.summary || "No summary generated yet."}
      </p>

      <button
        onClick={summarize}
        disabled={summarizing}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300"
      >
        {summarizing ? "Summarizing…" : (article.summary ? "Regenerate Summary" : "Generate Summary")}
      </button>

      {(user?.role === "admin" || user?.id === article.createdBy?._id) && (
        <div className="mt-6 flex items-center gap-4">
          <Link
            href={`/articles/edit?id=${article._id}`}
            className="text-blue-600 font-medium hover:underline"
          >
            Edit Article
          </Link>

          {user?.role === "admin" && (
            <button
              onClick={deleteArticle}
              disabled={deleting}
              className="text-red-600 font-medium hover:underline disabled:text-red-300"
            >
              {deleting ? "Deleting…" : "Delete Article"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
