"use client";

import { useState } from "react";
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit2,
  ArrowUp,
  ArrowDown,
  Upload,
  Check,
  Eye,
  Sparkles,
  Save,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { HeroSlideCMS, CMSData } from "@/lib/cms-db";
import { cmsClient } from "@/lib/cms-db";
import { HERO_SERVICES, resolveHeroSrc, type HeroServiceId } from "@/lib/hero";

interface HeroManagerTabProps {
  data: CMSData;
  onRefresh: () => void;
}

const PRESET_IMAGES = [
  {
    label: "Kigali HQ Building",
    url: "/images/hq-building.jpg",
  },
  {
    label: "City LED Media Facade",
    url: "/images/city-led-aerial.jpg",
  },
  {
    label: "Night City Masterplan",
    url: "/images/city-night-aerial.jpg",
  },
  {
    label: "Concert Stage & Staging",
    url: "/images/concert-stage.jpg",
  },
  {
    label: "Solar Energy & PV Canopy",
    url: "/images/solar-parking-canopy.jpg",
  },
  {
    label: "Battery Energy Storage",
    url: "/images/battery-storage.jpg",
  },
];

export function HeroManagerTab({ data, onRefresh }: HeroManagerTabProps) {
  const [slides, setSlides] = useState<HeroSlideCMS[]>(data.settings.hero_slides || []);
  const [editingSlide, setEditingSlide] = useState<HeroSlideCMS | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // New slide form state
  const [formData, setFormData] = useState<Partial<HeroSlideCMS>>({
    title: "",
    subtitle: "",
    src: "",
    alt: "",
    active: true,
    service: "green-energy",
    short: "",
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setFormData((prev) => ({
        ...prev,
        src: dataUrl,
        alt: prev.alt || file.name.replace(/\.[^/.]+$/, ""),
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleMove = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= slides.length) return;

    const updated = [...slides];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    // Reassign order
    const ordered = updated.map((s, i) => ({ ...s, order: i }));
    setSlides(ordered);
    await cmsClient.saveHeroSlides(ordered);
    onRefresh();
  };

  const handleToggleActive = async (id: string) => {
    const updated = slides.map((s) => (s.id === id ? { ...s, active: !s.active } : s));
    setSlides(updated);
    await cmsClient.saveHeroSlides(updated);
    onRefresh();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this hero slide?")) return;
    const updated = slides.filter((s) => s.id !== id).map((s, i) => ({ ...s, order: i }));
    setSlides(updated);
    await cmsClient.saveHeroSlides(updated);
    onRefresh();
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.src) {
      alert("Please provide an image URL or upload an image file");
      return;
    }

    let updated: HeroSlideCMS[];
    if (editingSlide) {
      updated = slides.map((s) =>
        s.id === editingSlide.id ? ({ ...s, ...formData } as HeroSlideCMS) : s,
      );
    } else {
      const newSlide: HeroSlideCMS = {
        id: `slide-${Date.now()}`,
        src: formData.src || "",
        alt: formData.alt || "Hero background",
        title: formData.title || "",
        subtitle: "",
        order: slides.length,
        active: formData.active !== false,
        service: formData.service ?? "green-energy",
        short: formData.short || "",
      };
      updated = [...slides, newSlide];
    }

    setSlides(updated);
    await cmsClient.saveHeroSlides(updated);
    onRefresh();

    setEditingSlide(null);
    setIsAddingNew(false);
    setFormData({
      title: "",
      subtitle: "",
      src: "",
      alt: "",
      active: true,
      service: "green-energy",
      short: "",
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const startEdit = (slide: HeroSlideCMS) => {
    setEditingSlide(slide);
    setIsAddingNew(false);
    setFormData(slide);
  };

  const startAdd = () => {
    setEditingSlide(null);
    setIsAddingNew(true);
    setFormData({
      title: "",
      subtitle: "",
      src: PRESET_IMAGES[0].url,
      alt: "",
      active: true,
      service: "green-energy",
      short: "",
    });
  };

  const activeSlides = slides.filter((s) => s.active);
  const currentPreviewSlide = activeSlides[previewIndex % (activeSlides.length || 1)] || slides[0];

  return (
    <div className="space-y-8">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Hero Image & Carousel Manager
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Dynamically update, upload, reorder, and preview the Home page hero background images.
          </p>
        </div>
        <button
          onClick={startAdd}
          className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110 active:scale-98"
        >
          <Plus className="h-4 w-4" />
          <span>Add Hero Slide</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>Hero slides updated and saved to database successfully!</span>
        </div>
      )}

      {/* Live Interactive Carousel Preview */}
      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/60 px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
            <Eye className="h-4 w-4 text-emerald-400" />
            <span>Interactive Live Hero Preview (Home Page Viewport)</span>
          </div>
          <span className="text-[11px] text-zinc-400">
            {activeSlides.length} active slides in rotation
          </span>
        </div>

        {currentPreviewSlide ? (
          <div className="relative aspect-[21/9] min-h-[300px] w-full overflow-hidden bg-black flex items-center justify-center">
            {/* Background image */}
            <img
              src={resolveHeroSrc(currentPreviewSlide.src)}
              alt={currentPreviewSlide.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-60"
            />
            {/* Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/50" />

            {/* Simulated Hero Text */}
            <div className="relative z-10 max-w-3xl px-6 text-center">
              <span className="inline-block rounded-full bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 text-[10px] font-semibold text-emerald-300 uppercase tracking-widest mb-2">
                {HERO_SERVICES.find((s) => s.id === currentPreviewSlide.service)?.label}
              </span>
              <h1 className="font-display text-lg sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight">
                {currentPreviewSlide.title}
              </h1>
            </div>

            {/* Navigation arrows */}
            {activeSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setPreviewIndex((previewIndex - 1 + activeSlides.length) % activeSlides.length)
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white backdrop-blur border border-white/20 hover:bg-black/80"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewIndex((previewIndex + 1) % activeSlides.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white backdrop-blur border border-white/20 hover:bg-black/80"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-zinc-500">
            No active hero slides. Enable or add a slide below to display on the homepage.
          </div>
        )}
      </div>

      {/* Edit / Add Slide Modal/Drawer Form */}
      {(isAddingNew || editingSlide) && (
        <div className="rounded-3xl border border-emerald-500/30 bg-zinc-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl animate-in fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-white">
                {editingSlide ? "Edit Hero Slide" : "Add New Hero Background Slide"}
              </h3>
            </div>
            <button
              onClick={() => {
                setEditingSlide(null);
                setIsAddingNew(false);
              }}
              className="text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSaveSlide} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Image Caption
                </label>
                <input
                  type="text"
                  required
                  value={formData.title || ""}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Solar carports"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Short Caption (phones)
                </label>
                <input
                  type="text"
                  value={formData.short || ""}
                  onChange={(e) => setFormData({ ...formData, short: e.target.value })}
                  placeholder="e.g. Carports"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Hero Slide (service)
                </label>
                <select
                  value={formData.service ?? "green-energy"}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value as HeroServiceId })
                  }
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                >
                  {HERO_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Background Image Source (Direct URL or File Upload)
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  required
                  value={formData.src || ""}
                  onChange={(e) => setFormData({ ...formData, src: e.target.value })}
                  placeholder="https://... or /images/your-photo.jpg or upload below"
                  className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                />
                <label className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 transition">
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

              {/* Quick Image Presets */}
              <div className="mt-3">
                <span className="text-[11px] text-zinc-400 block mb-1.5">
                  Or select from high-resolution gallery presets:
                </span>
                <div className="flex flex-wrap gap-2">
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, src: preset.url, alt: preset.label })
                      }
                      className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
                        formData.src === preset.url
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-300 font-medium"
                          : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Preview Box */}
              {formData.src && (
                <div className="mt-4 relative aspect-[21/9] max-h-48 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                  <img
                    src={resolveHeroSrc(formData.src)}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 p-3 flex items-end">
                    <span className="text-[10px] text-white/80">Selected background preview</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="slide-active"
                checked={formData.active !== false}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="h-4 w-4 rounded border-zinc-700 text-emerald focus:ring-emerald"
              />
              <label htmlFor="slide-active" className="text-xs text-zinc-300 font-medium">
                Make this slide active immediately on the public homepage
              </label>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setEditingSlide(null);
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
                <span>{editingSlide ? "Update Hero Slide" : "Save & Publish Slide"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List of existing slides */}
      <div className="space-y-4">
        <h3 className="font-display text-base font-semibold text-white">
          Configured Carousel Slides ({slides.length})
        </h3>

        <div className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 gap-4 hover:bg-zinc-800/30 transition"
            >
              {/* Left: Thumbnail & Content */}
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                  <img
                    src={resolveHeroSrc(slide.src)}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[9px] font-mono text-zinc-300">
                    #{index + 1}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${
                        slide.active ? "bg-emerald-400 animate-pulse" : "bg-zinc-600"
                      }`}
                    />
                    <h4 className="font-medium text-sm text-white truncate max-w-md">
                      {slide.title}
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-400 line-clamp-1 max-w-lg">
                    {HERO_SERVICES.find((service) => service.id === slide.service)?.label}
                  </p>
                  <span className="text-[10px] text-zinc-400 mt-1 block truncate max-w-sm">
                    {slide.src}
                  </span>
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                {/* Move buttons */}
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => handleMove(index, "up")}
                  title="Move slide up"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={index === slides.length - 1}
                  onClick={() => handleMove(index, "down")}
                  title="Move slide down"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>

                {/* Active toggle */}
                <button
                  type="button"
                  onClick={() => handleToggleActive(slide.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium border ${
                    slide.active
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-zinc-800 bg-zinc-950 text-zinc-500"
                  }`}
                >
                  {slide.active ? "Active" : "Inactive"}
                </button>

                {/* Edit */}
                <button
                  type="button"
                  onClick={() => startEdit(slide)}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white"
                  title="Edit slide"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => handleDelete(slide.id)}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                  title="Delete slide"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
