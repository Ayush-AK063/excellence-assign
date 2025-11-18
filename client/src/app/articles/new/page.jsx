"use client";

import { useState } from "react";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function NewArticlePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!title || !content) {
      toast.error("Title and content are required");
      return;
    }

    setLoading(true);

    try {
      await api.post("/articles", {
        title,
        content,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });

      toast.success("Article created!");

      setTimeout(() => router.push("/dashboard"), 500);
    } catch (err) {
      console.error(err);
      toast.error("Failed to create article");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md p-8 rounded-lg">
      <h1 className="text-3xl font-bold mb-6">Create New Article</h1>

      {/* Title Field */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Title</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-lg"
          placeholder="Enter article title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* Content Field */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Content</label>
        <textarea
          rows={10}
          className="w-full p-3 border border-gray-300 rounded-lg"
          placeholder="Write your article content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
      </div>

      {/* Tags Field */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Tags (comma separated)</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-lg"
          placeholder="e.g. javascript, nextjs, ai"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
      </div>

      {/* Submit Button */}
      <button
        onClick={submit}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300"
      >
        {loading ? "Creating..." : "Create Article"}
      </button>
    </div>
  );
}
