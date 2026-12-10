import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n/i18n";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Mashariki Life" }, { name: "description", content: "How Mashariki Life collects, uses and protects personal information." }, { property: "og:title", content: "Privacy Policy — Mashariki Life" }, { property: "og:description", content: "How Mashariki Life collects, uses and protects personal information." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  const { language } = useI18n();
  const isZh = language === "zh";
  return (
    <article className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald">{isZh ? "法律信息" : "Legal"}</p>
      <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">{isZh ? "隐私政策" : "Privacy policy"}</h1>
      <p className="mt-5 text-sm text-muted-foreground">{isZh ? "最后更新：2026年10月12日" : "Last updated: October 12, 2026"}</p>
      <div className="mt-12 space-y-10 text-base leading-8 text-muted-foreground">
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {isZh ? "我们收集的信息" : "Information we collect"}
          </h2>
          <p className="mt-3">
            {isZh ? "我们可能收集您通过表单提供的信息，例如姓名、电子邮箱、公司、电话号码和留言。我们也会接收运营和保护本网站所需的基本技术信息。" : "We may collect information you provide through forms, such as your name, email address, company, phone number, and message. We also receive basic technical information needed to operate and secure this website."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {isZh ? "我们如何使用信息" : "How we use information"}
          </h2>
          <p className="mt-3">
            {isZh ? "我们使用您提交的信息来回复咨询、提供所需服务、改进网站、沟通相关业务事项并保护系统免遭滥用。" : "We use submitted information to respond to enquiries, provide requested services, improve our website, communicate about relevant business matters, and protect our systems from misuse."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {isZh ? "网站统计与求职申请" : "Website statistics and job applications"}
          </h2>
          <p className="mt-3">
            {isZh ? "我们会匿名统计页面和产品的浏览次数，以了解哪些内容最受关注。这些统计不包含您的姓名、电子邮箱或 IP 地址；只有在您接受 Cookie 后，我们才会使用随机访问编号来统计访客数量。您提交的简历和求职信会通过电子邮件发送给我们的招聘团队，仅用于评估您的申请。" : "We count page and product views anonymously to understand which content is most useful. These counts do not include your name, email address, or IP address; a random visit number is used to count visitors only if you accept cookies. CVs and cover letters you submit are emailed to our recruitment team and used only to assess your application."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {isZh ? "信息共享与保留" : "Sharing and retention"}
          </h2>
          <p className="mt-3">
            {isZh ? "我们不会出售个人信息。为运营网站或遵守法律要求，我们可能与服务提供商共享信息。我们仅在实现这些目的所合理需要的期限内保留信息。" : "We do not sell personal information. We may share it with service providers who help us operate the website or when required by law. We retain information only for as long as reasonably necessary for these purposes."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">{isZh ? "您的选择" : "Your choices"}</h2>
          <p className="mt-3">
            {isZh ? "在适用法律允许的范围内，您可以要求访问、更正或删除我们持有的个人信息。请通过联系页面提供的方式提交请求。" : "You may ask us to access, correct, or delete personal information we hold about you, subject to applicable law. Contact us through the details on our contact page to make a request."}
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold text-foreground">{isZh ? "联系我们" : "Contact"}</h2>
          <p className="mt-3">
            Mashariki Life Group, KN 89 St, No. 19, Kabasengerezi cell, Muhima sector, Nyarugenge
            District, Kigali City, Rwanda.
          </p>
        </section>
      </div>
    </article>
  );
}
