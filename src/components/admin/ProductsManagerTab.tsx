"use client";

import { useState } from "react";
import {
  Package,
  Plus,
  Trash2,
  Edit2,
  Search,
  Upload,
  Check,
  X,
  Save,
  ShoppingBag,
  Calendar,
  Sparkles,
  Info,
} from "lucide-react";
import type { ProductItemCMS, CMSData } from "@/lib/cms-db";
import { cmsClient } from "@/lib/cms-db";

interface ProductsManagerTabProps {
  data: CMSData;
  onRefresh: () => void;
}

const CATEGORIES = [
  "All",
  "LED Display Screens",
  "Solar & Energy Storage",
  "Stage & Event Lighting",
  "Bathroom & Sanitary Ware",
];

export function ProductsManagerTab({ data, onRefresh }: ProductsManagerTabProps) {
  const [products, setProducts] = useState<ProductItemCMS[]>(data.products || []);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState<ProductItemCMS | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<ProductItemCMS>>({
    name: "",
    nameZh: "",
    category: "LED Display Screens",
    categoryZh: "LED 显示大屏",
    categoryKey: "led-screens",
    modes: ["buy", "rent"],
    image: "/images/concert-stage.jpg",
    tagline: "",
    taglineZh: "",
    description: "",
    descriptionZh: "",
    badge: "Official Distribution",
    badgeZh: "官方直销",
    specs: [
      {
        label: "Engineering Standard",
        labelZh: "工程标准",
        value: "Industrial Heavy Duty",
        valueZh: "工业重载",
      },
    ],
    features: [
      "Manufactured to international ISO and CE engineering standards",
      "Backed by Mashariki full-lifecycle local field technical support",
    ],
    published: true,
  });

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
    if (!formData.name || !formData.category) {
      alert("Please provide at least a product name and category");
      return;
    }

    const itemToSave: ProductItemCMS = {
      id: editingProduct?.id || `prod-${Date.now()}`,
      name: formData.name,
      nameZh: formData.nameZh || formData.name,
      category: formData.category || "LED Display Screens",
      categoryZh: formData.categoryZh || formData.category || "LED 显示大屏",
      categoryKey: formData.categoryKey || "led-screens",
      modes: formData.modes && formData.modes.length > 0 ? formData.modes : ["buy"],
      image:
        formData.image || "/images/concert-stage.jpg",
      gallery: formData.gallery || [
        formData.image || "/images/concert-stage.jpg",
      ],
      tagline: formData.tagline || "",
      taglineZh: formData.taglineZh || formData.tagline || "",
      description: formData.description || "",
      descriptionZh: formData.descriptionZh || formData.description || "",
      badge: formData.badge,
      badgeZh: formData.badgeZh || formData.badge,
      specs: formData.specs || [],
      features: formData.features || [],
      published: formData.published !== false,
      createdAt: editingProduct?.createdAt || new Date().toISOString(),
    };

    await cmsClient.saveProduct(itemToSave);
    setActionSuccess(
      editingProduct ? "Product updated successfully!" : "New product added to catalog!",
    );
    onRefresh();
    setEditingProduct(null);
    setIsAddingNew(false);
    setTimeout(() => setActionSuccess(null), 5000);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    await cmsClient.deleteProduct(id);
    onRefresh();
  };

  const handleTogglePublish = async (prod: ProductItemCMS) => {
    const updated = { ...prod, published: !prod.published };
    await cmsClient.saveProduct(updated);
    onRefresh();
  };

  const startEdit = (prod: ProductItemCMS) => {
    setEditingProduct(prod);
    setIsAddingNew(false);
    setFormData(prod);
  };

  const startAdd = () => {
    setEditingProduct(null);
    setIsAddingNew(true);
    setFormData({
      name: "",
      nameZh: "",
      category: "LED Display Screens",
      categoryZh: "LED 显示大屏",
      categoryKey: "led-screens",
      modes: ["buy", "rent"],
      image: "/images/IMG_1779.PNG",
      tagline: "",
      taglineZh: "",
      description: "",
      descriptionZh: "",
      badge: "New Arrival",
      badgeZh: "新品上线",
      specs: [
        { label: "Specifications", value: "Commercial Grade" },
        { label: "Warranty", value: "3 Years Local Field Warranty" },
      ],
      features: [
        "High durability industrial design for tropical African climate",
        "Full turnkey integration with on-site deployment team",
      ],
      published: true,
    });
  };

  const filteredProducts = (data.products || []).filter((item) => {
    const matchesCat =
      selectedCategory === "All" ||
      item.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Products & Solutions Catalog Manager
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Manage LED screens, solar storage, stage lighting, and architectural sanitary solutions.
          </p>
        </div>
        <button
          onClick={startAdd}
          className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110 active:scale-98"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Showroom Policy Banner */}
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200 flex items-start gap-3">
        <Sparkles className="h-4 w-4 text-gold shrink-0 mt-0.5" />
        <div>
          <strong className="block font-semibold text-white mb-0.5">
            Physical Showroom Experience Policy Active
          </strong>
          <span>
            Per executive showroom directives, all public product cards and detail modals completely
            omit price tags, displaying:{" "}
            <em>"Visit our physical showroom to experience these solutions live."</em> Inquiries
            directly route quotation and rental inquiries to your sales desk.
          </span>
        </div>
      </div>

      {actionSuccess && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Add / Edit Product Form */}
      {(isAddingNew || editingProduct) && (
        <div className="rounded-3xl border border-blue-500/30 bg-zinc-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl animate-in fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-blue-400" />
              <h3 className="font-display text-lg font-bold text-white">
                {editingProduct ? "Edit Product Item" : "Add Equipment / Solution to Catalog"}
              </h3>
            </div>
            <button
              onClick={() => {
                setEditingProduct(null);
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
                  Product Name (English) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ultra-HD 2.5mm Indoor Stage & Event LED Screen"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Product Name (Chinese)
                </label>
                <input
                  type="text"
                  value={formData.nameZh || ""}
                  onChange={(e) => setFormData({ ...formData, nameZh: e.target.value })}
                  placeholder="e.g. 超高清 2.5mm 室内舞台与活动 LED 显示大屏"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Category</label>
                <select
                  value={formData.category || "LED Display Screens"}
                  onChange={(e) => {
                    const cat = e.target.value;
                    let key = "led-screens";
                    if (cat.includes("Solar")) key = "solar-storage";
                    else if (cat.includes("Stage")) key = "stage-events";
                    else if (cat.includes("Bathroom")) key = "bathroom-home";
                    setFormData({ ...formData, category: cat, categoryKey: key });
                  }}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3 py-2.5 text-xs text-white focus:border-blue-500"
                >
                  <option value="LED Display Screens">LED Display Screens</option>
                  <option value="Solar & Energy Storage">Solar & Energy Storage</option>
                  <option value="Stage & Event Lighting">Stage & Event Lighting</option>
                  <option value="Bathroom & Sanitary Ware">Bathroom & Sanitary Ware</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Badge / Highlight
                </label>
                <input
                  type="text"
                  value={formData.badge || ""}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  placeholder="e.g. Most Popular, Heavy Duty"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Procurement Options
                </label>
                <div className="flex items-center gap-4 py-2">
                  <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.modes?.includes("buy") ?? true}
                      onChange={(e) => {
                        const current = formData.modes || [];
                        const updated = e.target.checked
                          ? Array.from(new Set([...current, "buy" as const]))
                          : current.filter((m) => m !== "buy");
                        setFormData({ ...formData, modes: updated });
                      }}
                      className="rounded border-zinc-700 text-emerald"
                    />
                    <span>Direct Purchase</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.modes?.includes("rent") ?? false}
                      onChange={(e) => {
                        const current = formData.modes || [];
                        const updated = e.target.checked
                          ? Array.from(new Set([...current, "rent" as const]))
                          : current.filter((m) => m !== "rent");
                        setFormData({ ...formData, modes: updated });
                      }}
                      className="rounded border-zinc-700 text-gold"
                    />
                    <span>Event Rental</span>
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Tagline / Key Attribute (English)
              </label>
              <input
                type="text"
                value={formData.tagline || ""}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                placeholder="e.g. Die-cast magnesium cabinet with 3840Hz ultra-smooth refresh rate"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Detailed Engineering Description
              </label>
              <textarea
                rows={3}
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Technical overview, application environments, and operational reliability..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-blue-500"
              />
            </div>

            {/* Image upload */}
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Product Image (Direct URL or Upload)
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={formData.image || ""}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="Image URL or upload..."
                  className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:border-blue-500"
                />
                <label className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-700">
                  <Upload className="h-4 w-4 text-blue-400" />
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
                <div className="mt-3 relative h-28 w-36 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-1">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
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
                <span>{editingProduct ? "Update Product" : "Save & Add to Catalog"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat
                  ? "bg-blue-500/10 border border-blue-500/40 text-blue-400 font-semibold"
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
            placeholder="Search catalog items..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Products list */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No products match your filter. Click "+ Add New Product" to expand the catalog.
          </div>
        ) : (
          <div className="divide-y divide-zinc-800">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 gap-4 hover:bg-zinc-800/30 transition"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-1 flex items-center justify-center">
                    <img src={prod.image} alt="" className="h-full w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="rounded-full bg-blue-500/10 border border-blue-500/30 px-2 py-0.5 text-[10px] font-semibold text-blue-400">
                        {prod.category}
                      </span>
                      {prod.badge && (
                        <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                          {prod.badge}
                        </span>
                      )}
                      <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                        {prod.modes?.includes("buy") && (
                          <span className="inline-flex items-center gap-1 text-emerald-400">
                            <ShoppingBag className="h-3 w-3" /> Purchase
                          </span>
                        )}
                        {prod.modes?.includes("rent") && (
                          <span className="inline-flex items-center gap-1 text-gold">
                            <Calendar className="h-3 w-3" /> Rental
                          </span>
                        )}
                      </div>
                    </div>
                    <h4 className="font-display font-semibold text-sm text-white truncate max-w-lg">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5 max-w-xl">
                      {prod.tagline || prod.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTogglePublish(prod)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium border ${
                      prod.published
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-zinc-800 bg-zinc-950 text-zinc-500"
                    }`}
                  >
                    {prod.published ? "Active" : "Hidden"}
                  </button>

                  <button
                    type="button"
                    onClick={() => startEdit(prod)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white"
                    title="Edit product"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(prod.id)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                    title="Delete product"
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
