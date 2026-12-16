"use client";

import { useState } from "react";
import {
  Briefcase,
  Plus,
  Trash2,
  Edit2,
  Search,
  MapPin,
  Clock,
  Check,
  X,
  Save,
  Send,
  Sparkles,
} from "lucide-react";
import type { JobItem, CMSData } from "@/lib/cms-db";
import { cmsClient } from "@/lib/cms-db";
import { dispatchAutomatedNotification } from "@/lib/email-service";

interface CareersManagerTabProps {
  data: CMSData;
  onRefresh: () => void;
}

const DEPARTMENTS = [
  "All",
  "Engineering",
  "Operations",
  "Sales & Commercial",
  "Technical Support",
  "Design",
];

export function CareersManagerTab({ data, onRefresh }: CareersManagerTabProps) {
  const [careers, setCareers] = useState<JobItem[]>(data.careers || []);
  const [selectedDept, setSelectedDept] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingJob, setEditingJob] = useState<JobItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [notifySubscribers, setNotifySubscribers] = useState(true);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<JobItem>>({
    title: "",
    titleZh: "",
    department: "Engineering",
    departmentZh: "工程技术部",
    location: "Kigali, Rwanda",
    locationZh: "卢旺达 · 基加利",
    type: "Full-time",
    experience: "3+ years relevant engineering experience",
    description: "",
    descriptionZh: "",
    responsibilities: [
      "Lead technical engineering reviews and compliance for East African infrastructure projects.",
      "Liaise directly with factory fabrication partners and project stakeholders.",
    ],
    requirements: [
      "Degree in Electrical/Mechanical Engineering or related field.",
      "Fluency in English (French, Swahili, or Kinyarwanda is an advantage).",
    ],
    published: true,
  });

  const activeSubscribersCount = data.subscribers.filter((s) => s.status === "active").length;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      alert("Please provide at least a job title and description");
      return;
    }

    const slug =
      formData.slug ||
      formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const itemToSave: JobItem = {
      id: editingJob?.id || `job-${Date.now()}`,
      slug,
      title: formData.title,
      titleZh: formData.titleZh || formData.title,
      department: formData.department || "Engineering",
      departmentZh: formData.departmentZh || "工程技术部",
      location: formData.location || "Kigali, Rwanda",
      locationZh: formData.locationZh || "卢旺达 · 基加利",
      type: formData.type || "Full-time",
      experience: formData.experience || "3+ years",
      description: formData.description,
      descriptionZh: formData.descriptionZh || formData.description,
      responsibilities: formData.responsibilities || [],
      requirements: formData.requirements || [],
      published: formData.published !== false,
      createdAt: editingJob?.createdAt || new Date().toISOString(),
    };

    await cmsClient.saveCareer(itemToSave);

    if (notifySubscribers && itemToSave.published) {
      try {
        const dispatchResult = await dispatchAutomatedNotification({
          triggerType: "career",
          jobItem: itemToSave,
          subscribers: data.subscribers,
        });

        setActionSuccess(
          `Career vacancy saved! Automated email notification dispatched to ${dispatchResult.recipientCount} subscribers (${dispatchResult.status}).`,
        );
      } catch (err: any) {
        setActionSuccess("Job saved, but email notification failed: " + err.message);
      }
    } else {
      setActionSuccess(
        editingJob ? "Job posting updated!" : "New job vacancy posted successfully!",
      );
    }

    onRefresh();
    setEditingJob(null);
    setIsAddingNew(false);
    setTimeout(() => setActionSuccess(null), 5000);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this job posting?")) return;
    await cmsClient.deleteCareer(id);
    onRefresh();
  };

  const handleTogglePublish = async (job: JobItem) => {
    const updated = { ...job, published: !job.published };
    await cmsClient.saveCareer(updated);
    onRefresh();
  };

  const startEdit = (job: JobItem) => {
    setEditingJob(job);
    setIsAddingNew(false);
    setFormData(job);
    setNotifySubscribers(false);
  };

  const startAdd = () => {
    setEditingJob(null);
    setIsAddingNew(true);
    setNotifySubscribers(true);
    setFormData({
      title: "",
      titleZh: "",
      department: "Engineering",
      departmentZh: "工程技术部",
      location: "Kigali, Rwanda",
      locationZh: "卢旺达 · 基加利",
      type: "Full-time",
      experience: "3+ years relevant engineering experience",
      description: "",
      descriptionZh: "",
      responsibilities: [
        "Oversee technical project deployment and QA inspections across Rwanda.",
        "Collaborate with international supply partners and municipal engineers.",
      ],
      requirements: [
        "Bachelor's degree or equivalent technical certification.",
        "Demonstrated track record delivering complex commercial projects.",
      ],
      published: true,
    });
  };

  const filteredJobs = (data.careers || []).filter((item) => {
    const matchesDept =
      selectedDept === "All" || item.department.toLowerCase().includes(selectedDept.toLowerCase());
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Careers & Vacancies Manager
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Publish job openings and notify subscriber network of regional career opportunities.
          </p>
        </div>
        <button
          onClick={startAdd}
          className="inline-flex items-center gap-2 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110 active:scale-98"
        >
          <Plus className="h-4 w-4" />
          <span>Post New Job Vacancy</span>
        </button>
      </div>

      {actionSuccess && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Career Create / Edit Form */}
      {(isAddingNew || editingJob) && (
        <div className="rounded-3xl border border-amber-500/30 bg-zinc-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl animate-in fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-amber-400" />
              <h3 className="font-display text-lg font-bold text-white">
                {editingJob ? "Edit Job Vacancy" : "Post New Career Opening"}
              </h3>
            </div>
            <button
              onClick={() => {
                setEditingJob(null);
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
                  Job Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title || ""}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Senior Solar Power & Inverter Systems Engineer"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Job Title (Chinese)
                </label>
                <input
                  type="text"
                  value={formData.titleZh || ""}
                  onChange={(e) => setFormData({ ...formData, titleZh: e.target.value })}
                  placeholder="e.g. 资深太阳能与储能系统工程专家"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Department</label>
                <select
                  value={formData.department || "Engineering"}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3 py-2.5 text-xs text-white focus:border-amber-500"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Operations">Operations</option>
                  <option value="Sales & Commercial">Sales & Commercial</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Design & Architecture">Design & Architecture</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Location</label>
                <input
                  type="text"
                  required
                  value={formData.location || "Kigali, Rwanda"}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Kigali, Rwanda"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Job Type</label>
                <select
                  value={formData.type || "Full-time"}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3 py-2.5 text-xs text-white focus:border-amber-500"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Project-based">Project-based</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Job Overview & Role Description *
              </label>
              <textarea
                required
                rows={3}
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the primary mission, impact, and daily scope of this position..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Key Responsibilities (One per line)
              </label>
              <textarea
                rows={3}
                value={(formData.responsibilities || []).join("\n")}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    responsibilities: e.target.value.split("\n").filter(Boolean),
                  })
                }
                placeholder="Enter responsibilities, one on each line..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500 font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Requirements & Qualifications (One per line)
              </label>
              <textarea
                rows={3}
                value={(formData.requirements || []).join("\n")}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    requirements: e.target.value.split("\n").filter(Boolean),
                  })
                }
                placeholder="Enter qualifications, one on each line..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/60 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500 font-mono text-[11px]"
              />
            </div>

            {/* Subscriber Notification Option */}
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="notify-subscribers-job"
                  checked={notifySubscribers}
                  onChange={(e) => setNotifySubscribers(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-amber-500 text-amber-500 focus:ring-amber-500"
                />
                <div>
                  <label
                    htmlFor="notify-subscribers-job"
                    className="block text-xs font-semibold text-amber-200"
                  >
                    Dispatch automated job alert to all {activeSubscribersCount} active subscribers
                  </label>
                  <p className="mt-0.5 text-[11px] text-amber-300/80">
                    When saved, an automated HTML email with this job posting and application link
                    will be dispatched via Resend API.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setEditingJob(null);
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
                <span>{editingJob ? "Update Job Posting" : "Publish Vacancy & Notify"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                selectedDept === dept
                  ? "bg-amber-500/10 border border-amber-500/40 text-amber-400 font-semibold"
                  : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search roles or locations..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Job list */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
        {filteredJobs.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No job postings match your filter. Click "+ Post New Job Vacancy" to add one.
          </div>
        ) : (
          <div className="divide-y divide-zinc-800">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 gap-4 hover:bg-zinc-800/30 transition"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="rounded-full bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-zinc-400">
                      <MapPin className="h-3 w-3 text-zinc-500" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-zinc-400">
                      <Clock className="h-3 w-3 text-zinc-500" />
                      {job.type}
                    </span>
                  </div>
                  <h4 className="font-display font-semibold text-sm text-white truncate max-w-lg">
                    {job.title}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5 max-w-xl">
                    {job.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTogglePublish(job)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium border ${
                      job.published
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-zinc-800 bg-zinc-950 text-zinc-500"
                    }`}
                  >
                    {job.published ? "Active" : "Closed"}
                  </button>

                  <button
                    type="button"
                    onClick={() => startEdit(job)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white"
                    title="Edit job"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(job.id)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                    title="Delete job"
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
