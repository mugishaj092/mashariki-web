"use client";

import { useState } from "react";
import {
  Newspaper,
  Plus,
  Trash2,
  Edit2,
  Search,
  Upload,
  Send,
  Eye,
  Check,
  X,
  Save,
  Calendar,
  User,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import type { NewsItem, CMSData } from "@/lib/cms-db";
import { cmsClient } from "@/lib/cms-db";
import { dispatchAutomatedNotification } from "@/lib/email-service";
import { IMG } from "@/lib/images";

interface NewsManagerTabProps {
  data: CMSData;
  onRefresh: () => void;
}

const CATEGORIES = ["All", "Corporate", "Projects", "Technology", "Events", "Partnerships"];

export function NewsManagerTab({ data, onRefresh }: NewsManagerTabProps) {
  const [news, setNews] = useState<NewsItem[]>(data.news || []);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [notifySubscribers, setNotifySubscribers] = useState(true);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<NewsItem | null>(null);

  const [formData, setFormData] = useState<Partial<NewsItem>>({
    title: "",
    titleZh: "",
    category: "Corporate",
    categoryZh: "企业动态",
    date: new Date().toISOString().split("T")[0],
    author: "Mashariki Editorial",
    excerpt: "",
    excerptZh: "",
    content: "",
    contentZh: "",
    image: IMG.cityNightAerial,
    published: true,
  });

  const activeSubscribersCount = data.subscribers.filter((s) => s.status === "active").length;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setFormData((prev) => ({
        ...prev,
        image: event.target?.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.excerpt) {
      alert("Please provide at least a title and excerpt");
      return;
    }

    const slug =
      formData.slug ||
      formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const isNew = !editingItem;
    const itemToSave: NewsItem = {
      id: editingItem?.id || `news-${Date.now()}`,
      slug,
      title: formData.title,
      titleZh: formData.titleZh || formData.title,
      category: formData.category || "Corporate",
      categoryZh: formData.categoryZh || "企业动态",
      date: formData.date || new Date().toISOString().split("T")[0],
      author: formData.author || "Mashariki Editorial",
      excerpt: formData.excerpt,
      excerptZh: formData.excerptZh || formData.excerpt,
      content: formData.content || formData.excerpt,
      contentZh: formData.contentZh || formData.excerptZh || formData.excerpt,
      image: formData.image || IMG.cityNightAerial,
      published: formData.published !== false,
      createdAt: editingItem?.createdAt || new Date().toISOString(),
    };

    await cmsClient.saveNews(itemToSave);

    // If notification checkbox is checked and article is published, dispatch notification!
    if (notifySubscribers && itemToSave.published) {
      try {
        const dispatchResult = await dispatchAutomatedNotification({
          triggerType: "news",
          newsItem: itemToSave,
          subscribers: data.subscribers,
        });

        setActionSuccess(
          `Article saved! Automated email notification dispatched to ${dispatchResult.recipientCount} subscribers (${dispatchResult.status}).`,
        );
      } catch (err: any) {
        console.error("Email dispatch failed:", err);
        setActionSuccess("Article saved, but email notification failed: " + err.message);
      }
    } else {
      setActionSuccess(
        isNew ? "New article published successfully!" : "Article updated successfully!",
      );
    }

    onRefresh();
    setEditingItem(null);
    setIsAddingNew(false);
    setTimeout(() => setActionSuccess(null), 5000);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this news article?")) return;
    await cmsClient.deleteNews(id);
    onRefresh();
  };

  const handleTogglePublish = async (item: NewsItem) => {
    const updated = { ...item, published: !item.published };
    await cmsClient.saveNews(updated);
    onRefresh();
  };

  const startEdit = (item: NewsItem) => {
    setEditingItem(item);
    setIsAddingNew(false);
    setFormData(item);
    setNotifySubscribers(false); // Default to false when editing existing
  };

  const startAdd = () => {
    setEditingItem(null);
    setIsAddingNew(true);
    setNotifySubscribers(true); // Default to true when publishing brand new
    setFormData({
      title: "",
      titleZh: "",
      category: "Projects",
      categoryZh: "重点工程",
      date: new Date().toISOString().split("T")[0],
      author: "Mashariki Editorial",
      excerpt: "",
      excerptZh: "",
      content: "",
      contentZh: "",
      image: IMG.cityNightAerial,
      published: true,
    });
  };

  const filteredNews = (data.news || []).filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            News & Press CMS Manager
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Publish press announcements and automatically notify email subscribers.
          </p>
        </div>
        <button
          onClick={startAdd}
          className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110 active:scale-98"
        >
          <Plus className="h-4 w-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {actionSuccess && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Article Create / Edit Modal Form */}
      {(isAddingNew || editingItem) && (
        <div className="rounded-3xl border border-emerald-500/30 bg-zinc-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl animate-in fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
            <div className="flex items-center gap-2">
              <Newspaper className="h-4 w-4 text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-white">
                {editingItem ? "Edit News Article" : "Create & Publish New Article"}
              </h3>
            </div>
            <button
              onClick={() => {
                setEditingItem(null);
                setIsAddingNew(false);
              }}
              className="text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Article Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title || ""}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Mashariki Powers Kigali Arena With Next-Gen LED Video Wall"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Article Title (Chinese)
                </label>
                <input
                  type="text"
                  value={formData.titleZh || ""}
                  onChange={(e) => setFormData({ ...formData, titleZh: e.target.value })}
                  placeholder="e.g. Mashariki 为基加利国家体育馆交付新一代高亮LED视频墙"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Category</label>
                <select
                  value={formData.category || "Corporate"}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3 py-2.5 text-xs text-white focus:border-emerald-500"
                >
                  <option value="Corporate">Corporate</option>
                  <option value="Projects">Projects</option>
                  <option value="Technology">Technology</option>
                  <option value="Events">Events</option>
                  <option value="Partnerships">Partnerships</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Date</label>
                <input
                  type="date"
                  value={formData.date || ""}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3 py-2 text-xs text-white focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Author</label>
                <input
                  type="text"
                  value={formData.author || "Mashariki Editorial"}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Summary / Excerpt (English) *
              </label>
              <textarea
                required
                rows={2}
                value={formData.excerpt || ""}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                placeholder="Brief summary displayed on cards and in subscriber email previews..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Full Article Content (English)
              </label>
              <textarea
                rows={4}
                value={formData.content || ""}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Full article copy, project specifications, and quotes..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500 font-sans"
              />
            </div>

            {/* Image upload and preview */}
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Article Featured Cover Image
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={formData.image || ""}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="Image URL or upload..."
                  className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:border-emerald-500"
                />
                <label className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-700">
                  <Upload className="h-4 w-4 text-emerald-400" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {formData.image && (
                <div className="mt-3 relative h-28 w-48 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                  <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>

            {/* Subscriber Notification Option */}
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="notify-subscribers"
                  checked={notifySubscribers}
                  onChange={(e) => setNotifySubscribers(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-amber-500 text-amber-500 focus:ring-amber-500"
                />
                <div>
                  <label
                    htmlFor="notify-subscribers"
                    className="block text-xs font-semibold text-amber-200"
                  >
                    Dispatch automated email notification to all {activeSubscribersCount} active
                    subscribers
                  </label>
                  <p className="mt-0.5 text-[11px] text-amber-300/80">
                    When saved, an automated HTML email with this article's headline and link will
                    be dispatched via Resend API.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setIsAddingNew(false);
                }}
                className="rounded-xl border border-zinc-700 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
              >
                <Save className="h-4 w-4" />
                <span>{editingItem ? "Update Article" : "Publish Article & Notify"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat
                  ? "bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 font-semibold"
                  : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Articles List Table */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
        {filteredNews.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No news articles match your filter. Click "+ Write New Article" to create one.
          </div>
        ) : (
          <div className="divide-y divide-zinc-800">
            {filteredNews.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 gap-4 hover:bg-zinc-800/30 transition"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                    <img src={item.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                        {item.category}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {new Date(item.date).toLocaleDateString()}
                      </span>
                      <span className="text-[11px] text-zinc-400">• By {item.author}</span>
                    </div>
                    <h4 className="font-display font-semibold text-sm text-white truncate max-w-lg">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5 max-w-xl">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTogglePublish(item)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium border ${
                      item.published
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-zinc-800 bg-zinc-950 text-zinc-500"
                    }`}
                  >
                    {item.published ? "Published" : "Draft"}
                  </button>

                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white"
                    title="Edit article"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                    title="Delete article"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
