"use client";

import { useCallback, useEffect, useState } from "react";
import api from "@/lib/api";
import { useSearchParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function EditArticlePage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const router = useRouter();

  const [article, setArticle] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch article data safely
  const load = useCallback(async () => {
    try {
      const res = await api.get(`/articles/${id}`);
      const a = res.data;

      setArticle(a);
      setTitle(a.title);
      setContent(a.content);
      setTags(a.tags.join(", "));
    } catch (err) {
      toast.error("Failed to load article");
      console.error(err);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (!id) return;
    (async () => await load())();
  }, [id, load]);

  const save = async () => {
    if (!title || !content) {
      toast.error("Title and content are required");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/articles/${id}`, {
        title,
        content,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });

      toast.success("Article updated successfully!");

      setTimeout(() => {
        router.push(`/articles/${id}`);
      }, 500);
    } catch (err) {
      console.error("Update failed:", err);
      toast.error("Failed to update article");
    }

    setSaving(false);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-gray-600">
        Loading article…
      </div>
    );

  if (!article)
    return <p className="text-center text-gray-500">Article not found.</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md p-8 rounded-lg">
      <h1 className="text-3xl font-bold mb-6">Edit Article</h1>

      {/* Title */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Title</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* Content */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Content</label>
        <textarea
          rows={10}
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
      </div>

      {/* Tags */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">
          Tags (comma separated)
        </label>
        <input
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
      </div>

      {/* Save button */}
      <button
        onClick={save}
        disabled={saving}
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition disabled:bg-green-300"
      >
        {saving ? "Saving…" : "Save Changes"}
      </button>
    </div>
  );
}
