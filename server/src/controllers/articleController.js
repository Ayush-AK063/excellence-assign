import Article from "../models/Article.js";
import { summarizeWithLLM } from "../services/llmService.js"

export const createArticle = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const article = await Article.create({
      title,
      content,
      tags: tags || [],
      createdBy: req.user._id,
    });

    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const q = {};

    if (req.query.tag) q.tags = req.query.tag;

    if (req.query.search)
      q.$or = [
        { title: new RegExp(req.query.search, "i") },
        { content: new RegExp(req.query.search, "i") },
      ];

    const articles = await Article.find(q)
      .populate("createdBy", "name email role")
      .sort({ createdAt: -1 });

    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOne = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate(
      "createdBy",
      "name email role"
    );

    if (!article) return res.status(404).json({ message: "Not found" });

    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: "Not found" });

    // only owner or admin can update
    if (
      String(article.createdBy) !== String(req.user._id) &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Forbidden" });
    }

    article.title = req.body.title ?? article.title;
    article.content = req.body.content ?? article.content;
    article.tags = req.body.tags ?? article.tags;

    await article.save();

    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);

    if (!article) return res.status(404).json({ message: "Not found" });

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const summarize = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: "Not found" });
    }

    // Always use Gemini only
    const summary = await summarizeWithLLM(article.content);

    article.summary = summary;
    await article.save();

    return res.json({ summary, article });
  } catch (err) {
    console.error("Summarize error:", err);
    return res.status(500).json({ message: err.message });
  }
};

