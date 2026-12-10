import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Search, MapPin, Clock, Briefcase, Check, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { cmsClient, type JobItem } from "@/lib/cms-db";
import { submitJobApplication } from "@/lib/api";
import { track } from "@/lib/analytics";
import { Turnstile } from "@/components/site/Turnstile";
import { IMG } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";
import { FadeUp } from "@/components/site/Motion";
import { useI18n } from "@/lib/i18n/i18n";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Mashariki Life" },
      {
        name: "description",
        content:
          "Join Mashariki Life — engineering, design, sales, operations and creative roles across Africa.",
      },
      { property: "og:title", content: "Careers — Mashariki Life" },
      {
        property: "og:description",
        content: "Build the future of energy, lighting and premium living from the East.",
      },
    ],
  }),
  component: Careers,
});

function ApplyForm({ job, onDone }: { job: JobItem; onDone: () => void }) {
  const { language } = useI18n();
  const isZh = language === "zh";

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const formData = new FormData(form);
      formData.set("jobTitle", job.title);
      await submitJobApplication(job.slug, formData);
      track("form_submit", `application: ${job.title}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError(
        isZh
          ? "抱歉，申请未能提交。请将简历发送至 thindacoltd@gmail.com。"
          : "Sorry, your application could not be submitted. Please email your CV to thindacoltd@gmail.com.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="border-t border-border/60 bg-secondary/40 p-6 text-sm text-emerald flex items-center gap-2">
        <Check className="h-4 w-4" />
        <span>{isZh ? "感谢您的申请 — 我们的招聘团队将尽快与您联系。" : "Thanks — your application was submitted. Our recruitment team will be in touch."}</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border-t border-border/60 bg-secondary/30 p-6 text-xs sm:text-sm"
    >
      <div className="mb-4">
        <h4 className="font-semibold text-foreground text-sm mb-1">
          {isZh ? "职位描述与要求" : "Role Overview & Requirements"}
        </h4>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">
          {isZh && job.descriptionZh ? job.descriptionZh : job.description}
        </p>

        {job.responsibilities && job.responsibilities.length > 0 && (
          <div className="mb-3">
            <span className="font-medium text-foreground text-xs block mb-1">
              {isZh ? "主要职责：" : "Key Responsibilities:"}
            </span>
            <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
              {job.responsibilities.map((r, idx) => (
                <li key={idx}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        {job.requirements && job.requirements.length > 0 && (
          <div>
            <span className="font-medium text-foreground text-xs block mb-1">
              {isZh ? "任职要求：" : "Qualifications:"}
            </span>
            <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
              {job.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 pt-3 border-t border-border/50">
        <div>
          <label className="block text-xs font-medium text-foreground/80">
            {isZh ? "您的姓名" : "Your name"}
          </label>
          <input
            type="text"
            name="name"
            required
            className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-emerald"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-foreground/80">
            {isZh ? "电子邮箱" : "Email"}
          </label>
          <input
            type="email"
            name="email"
            required
            className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-emerald"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-foreground/80">
          {isZh ? "电话号码" : "Phone number"}
        </label>
        <input
          type="tel"
          name="phone"
          className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-emerald"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-foreground/80">
          {isZh ? "个人简介 / 求职信" : "Short cover note"}
        </label>
        <textarea
          name="note"
          rows={3}
          placeholder={isZh ? "请简要介绍您的技术背景与相关项目经验..." : "Tell us about your background and recent projects..."}
          className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-emerald"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-foreground/80">
          {isZh ? "简历附件 (PDF, DOCX)" : "Resume (PDF, DOCX)"}
        </label>
        <input
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx"
          required
          className="mt-1 block w-full text-xs text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:gradient-emerald file:px-4 file:py-1.5 file:text-xs file:font-semibold file:text-white"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-foreground/80">
          {isZh ? "求职信附件（可选，PDF、DOCX）" : "Cover letter (optional, PDF, DOCX)"}
        </label>
        <input
          type="file"
          name="coverLetter"
          accept=".pdf,.doc,.docx"
          className="mt-1 block w-full text-xs text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:gradient-emerald file:px-4 file:py-1.5 file:text-xs file:font-semibold file:text-white"
        />
        <p className="mt-1 text-[11px] text-muted-foreground">
          {isZh ? "每个文件不超过 5 MB。" : "Maximum 5 MB per file."}
        </p>
      </div>
      {/* Spam trap: hidden from people, filled in by bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <Turnstile />
      {error && <p className="text-xs text-red-400">{error}</p>}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full gradient-emerald px-6 py-2.5 text-xs font-semibold text-primary-foreground shadow-elegant disabled:opacity-60 transition hover:brightness-110"
        >
          {status === "sending"
            ? isZh
              ? "正在提交..."
              : "Submitting..."
            : isZh
            ? "提交申请"
            : "Submit Application"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="rounded-full border border-border/60 px-5 py-2 text-xs text-muted-foreground hover:text-foreground"
        >
          {isZh ? "取消" : "Cancel"}
        </button>
      </div>
    </form>
  );
}

function Careers() {
  const { language } = useI18n();
  const isZh = language === "zh";

  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    cmsClient.getCareers().then(setJobs);

    const handleCmsUpdate = () => {
      cmsClient.getCareers().then(setJobs);
    };
    window.addEventListener("mashariki_cms_change", handleCmsUpdate);
    return () => window.removeEventListener("mashariki_cms_change", handleCmsUpdate);
  }, []);

  const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];
  const departmentLabel = (department: string) => {
    if (!isZh) return department;
    const labels: Record<string, string> = {
      All: "全部",
      Engineering: "工程",
      Sales: "销售",
      Operations: "运营",
      Marketing: "市场营销",
      Thinda: "Thinda",
      "Mashariki Groove": "Mashariki Groove",
    };
    return labels[department] ?? department;
  };
  const jobTypeLabel = (type: string) => {
    if (!isZh) return type;
    const labels: Record<string, string> = {
      "Full-time": "全职",
      "Part-time": "兼职",
      Contract: "合同制",
      Internship: "实习",
    };
    return labels[type] ?? type;
  };

  const filteredJobs = jobs.filter((j) => {
    if (!j.published) return false;
    const matchesDept =
      departmentFilter === "All" ||
      j.department.toLowerCase() === departmentFilter.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <>
      <PageHero
        eyebrow={isZh ? "加入我们" : "Careers"}
        title={isZh ? "自东方启程，共创非洲未来。" : "Build the future — from the East."}
        subtitle={
          isZh
            ? "我们欢迎工程师、设计师、销售业务主管与现场技术专家，共同赋能现代非洲绿色基建。"
            : "We hire engineers, designers, sales leaders, technicians and creators who want to shape modern Africa."
        }
        image={IMG.hqBuilding}
      />

      <Section>
        <SectionHeader
          eyebrow={isZh ? "最新职位空缺" : "Open roles"}
          title={isZh ? "正在热招岗位。" : "Currently hiring."}
        />

        {/* Filter and search */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDepartmentFilter(dept)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  departmentFilter === dept
                    ? "bg-emerald text-white shadow-sm"
                    : "border border-border/60 bg-card text-muted-foreground hover:border-emerald hover:text-foreground"
                }`}
              >
                 {departmentLabel(dept)}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isZh ? "搜索职位或地点..." : "Search positions or location..."}
              className="w-full rounded-full border border-border/60 bg-card pl-10 pr-4 py-2 text-xs text-foreground placeholder-muted-foreground outline-none focus:border-emerald transition"
            />
          </div>
        </div>

        {/* Job postings list */}
        <div className="mt-8 divide-y divide-border/60 rounded-3xl border border-border/60 bg-card overflow-hidden">
          {filteredJobs.length === 0 ? (
            <div className="py-16 text-center text-xs text-muted-foreground">
              {isZh ? "暂无符合筛选条件的空缺职位。" : "No job openings match your current filter."}
            </div>
          ) : (
            filteredJobs.map((j, i) => {
              const title = isZh && j.titleZh ? j.titleZh : j.title;
              const dept = isZh && j.departmentZh ? j.departmentZh : j.department;
              const loc = isZh && j.locationZh ? j.locationZh : j.location;

              return (
                <FadeUp key={j.id || j.slug} delay={i * 0.03}>
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenSlug(openSlug === j.slug ? null : j.slug)}
                      className="group flex w-full flex-col gap-3 p-6 text-left transition hover:bg-secondary/60 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="rounded-full bg-emerald/10 border border-emerald/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald">
                            {dept}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3 text-emerald" /> {loc}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                             <Clock className="h-3 w-3 text-gold" /> {jobTypeLabel(j.type)}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-xl font-semibold group-hover:text-emerald transition-colors">
                          {title}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-1 max-w-2xl">
                          {isZh && j.descriptionZh ? j.descriptionZh : j.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-4 py-2 text-xs font-semibold text-emerald group-hover:bg-emerald group-hover:text-white transition shrink-0">
                        <span>{openSlug === j.slug ? (isZh ? "收起" : "Close") : (isZh ? "查看并申请" : "View & Apply")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                    {openSlug === j.slug && (
                      <ApplyForm job={j} onDone={() => setOpenSlug(null)} />
                    )}
                  </div>
                </FadeUp>
              );
            })
          )}
        </div>
      </Section>

      <Section className="border-t border-border/60">
        <SectionHeader
          eyebrow={isZh ? "企业文化与福利" : "Culture"}
          title={isZh ? "在 Mashariki 的成长体验。" : "What we offer."}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {[
            {
              t: isZh ? "切实影响力" : "Impact",
              d: isZh
                ? "参与点亮东非城市主干道、建设清洁能源微电网的标志性工程。"
                : "Ship work that lights and powers real communities across Africa.",
            },
            {
              t: isZh ? "全球视野" : "Growth",
              d: isZh
                ? "对接国际一流制造伙伴，享有持续工程培训与深造机会。"
                : "Global tech partners, continuous learning and certification.",
            },
            {
              t: isZh ? "多元团队" : "Team",
              d: isZh
                ? "中非联合高管与工程专家团队，包容开放，崇尚实干。"
                : "Multidisciplinary, multicultural, ambitious engineering leads.",
            },
            {
              t: isZh ? "全面激励" : "Rewards",
              d: isZh
                ? "行业具备竞争力的薪酬体系、综合医疗保障与工程项目绩效奖金。"
                : "Competitive pay, full health cover, and project performance bonuses.",
            },
          ].map((v) => (
            <div key={v.t} className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="mb-3 h-1.5 w-8 rounded-full gradient-emerald" />
              <h3 className="font-display text-lg font-semibold">{v.t}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
