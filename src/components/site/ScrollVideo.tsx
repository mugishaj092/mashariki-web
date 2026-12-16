"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n";

// Both files are encoded with every frame as a keyframe, so the browser can show
// any moment of the clip without decoding from the start. Phones get a lighter 480p encode.
const DESKTOP_VIDEO = "/images/led-screen-scroll.mp4";
const MOBILE_VIDEO = "/images/led-screen-scroll-mobile.mp4";
const POSTER = "/images/led-screen-poster.jpg";
const HEADER_HEIGHT = 64;

type Text = { en: string; zh: string };

// Each chapter is a stretch of the scroll (start–end) that plays one scene of the clip
// (from–to, in seconds): the cabinet turning, opened up, locked together, then road cases.
// The road cases get the longest stretch because the call to action slides over them.
const CHAPTERS: {
  start: number;
  end: number;
  from: number;
  to: number;
  step: Text;
  title: Text;
  text: Text;
}[] = [
  {
    start: 0,
    end: 0.24,
    from: 0,
    to: 3,
    step: { en: "Perform", zh: "登场" },
    title: { en: "Built for events. Ready to perform.", zh: "为活动而生，随时登场。" },
    text: {
      en: "Rental LED screen cabinets for stages, concerts and live events across East Africa.",
      zh: "面向东非舞台、演唱会与现场活动的租赁 LED 显示屏箱体。",
    },
  },
  {
    start: 0.24,
    end: 0.52,
    from: 3,
    to: 6.5,
    step: { en: "Inside", zh: "内部" },
    title: { en: "Engineered from the inside out.", zh: "由内而外，精工打造。" },
    text: {
      en: "Every cabinet carries its own power and control, ready to light up the moment it connects.",
      zh: "每个箱体自带电源与控制系统，连接即可点亮。",
    },
  },
  {
    start: 0.52,
    end: 0.64,
    from: 6.5,
    to: 8,
    step: { en: "Build", zh: "组装" },
    title: { en: "Snaps together. Stays together.", zh: "快速拼接，稳固如一。" },
    text: {
      en: "Quick-lock frames join into seamless walls of any size.",
      zh: "快锁框架，可拼接成任意尺寸的无缝大屏。",
    },
  },
  {
    start: 0.64,
    end: 1,
    from: 8,
    to: 10,
    step: { en: "Tour", zh: "巡演" },
    title: { en: "Packed. Rolled in. Lit up.", zh: "装箱、进场、点亮。" },
    text: {
      en: "Road-case packing for a fast load-in at every venue.",
      zh: "专业航空箱包装，每个场地都能快速进场。",
    },
  },
];

// Shown one after another while the cabinet is opened up.
const FEATURES: Text[] = [
  { en: "Die-cast aluminium cabinet", zh: "压铸铝箱体" },
  { en: "Hot-swappable power & receiving cards", zh: "电源与接收卡支持热插拔" },
  { en: "Quick-lock fast assembly", zh: "快锁快速拼装" },
];
const FEATURE_START = 0.28;
const FEATURE_STEP = 0.05;
const FADE = 0.035;

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
// Video time (seconds) for a scroll progress, following the chapter stretches.
const videoTimeAt = (progress: number) => {
  const chapter = CHAPTERS.find((c) => progress <= c.end) ?? CHAPTERS[CHAPTERS.length - 1];
  const local = clamp01((progress - chapter.start) / (chapter.end - chapter.start));
  return chapter.from + local * (chapter.to - chapter.from);
};

export function ScrollVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const featureRefs = useRef<(HTMLLIElement | null)[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hintRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { language } = useI18n();
  const say = (text: Text) => (language === "zh" ? text.zh : text.en);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia("(max-width: 767px)");
    let frame = 0;
    let visible = false;
    let progress = 0;
    let shownTime = 0;
    let primed = false;

    const setSource = () => {
      const next = phone.matches ? MOBILE_VIDEO : DESKTOP_VIDEO;
      if (video.getAttribute("src") === next) return;
      video.src = next;
      video.load();
    };

    // Phones only paint a seeked frame after the video has started once.
    const prime = () => {
      if (primed || preference.matches) return;
      primed = true;
      video
        .play()
        .then(() => video.pause())
        .catch(() => {
          primed = false;
        });
    };

    const style = (el: HTMLElement | null | undefined, opacity: number, transform: string) => {
      if (!el) return;
      el.style.opacity = String(opacity);
      el.style.transform = transform;
    };

    const measure = () => {
      const bounds = section.getBoundingClientRect();
      const pinnedHeight =
        section.querySelector<HTMLElement>("[data-scroll-video-pin]")?.offsetHeight ??
        window.innerHeight - HEADER_HEIGHT;
      const travel = bounds.height - pinnedHeight;
      progress = Math.max(0, Math.min(1, (HEADER_HEIGHT - bounds.top) / Math.max(1, travel)));

      if (preference.matches) {
        // Everything is laid out as ordinary content; clear any animation styles.
        [...chapterRefs.current, ...featureRefs.current].forEach((el) => {
          if (el) el.style.opacity = el.style.transform = el.style.filter = "";
        });
        return;
      }

      // A chapter fades out just before its scene ends and the next fades in after it begins.
      CHAPTERS.forEach((chapter, i) => {
        const fadeIn = i === 0 ? 1 : smooth((progress - chapter.start) / FADE);
        const fadeOut = i === CHAPTERS.length - 1 ? 1 : smooth((chapter.end - progress) / FADE);
        const shown = Math.min(fadeIn, fadeOut);
        const shift = fadeIn < 1 ? (1 - fadeIn) * 28 : -(1 - fadeOut) * 28;
        const el = chapterRefs.current[i];
        style(el, shown, `translateY(${shift}px)`);
        if (el) el.style.filter = shown < 1 ? `blur(${(1 - shown) * 6}px)` : "";

        const filled = clamp01((progress - chapter.start) / (chapter.end - chapter.start));
        const fill = fillRefs.current[i];
        if (fill) fill.style.transform = `scaleX(${filled})`;
        const step = stepRefs.current[i];
        if (step)
          step.style.opacity =
            progress >= chapter.start && filled < 1 ? "1" : filled >= 1 ? "0.7" : "0.4";
      });

      const inside = CHAPTERS[1];
      const insideOut = smooth((inside.end - progress) / FADE);
      FEATURES.forEach((_, i) => {
        const fadeIn = smooth((progress - FEATURE_START - i * FEATURE_STEP) / FADE);
        const shown = Math.min(fadeIn, insideOut);
        style(featureRefs.current[i], shown, `translateX(${(1 - fadeIn) * 24}px)`);
      });

      style(
        hintRef.current,
        1 - smooth(progress / 0.05),
        `translateY(${smooth(progress / 0.05) * 12}px)`,
      );
    };

    // Runs every frame while the section is on screen and eases the picture
    // towards the scroll position, so fast flicks do not make the video jump.
    const tick = () => {
      frame = 0;
      measure();
      if (!preference.matches && Number.isFinite(video.duration) && video.duration > 0) {
        const target = Math.min(videoTimeAt(progress), Math.max(0, video.duration - 0.05));
        shownTime += (target - shownTime) * 0.22;
        if (Math.abs(target - shownTime) < 0.01) shownTime = target;
        if (!video.seeking && Math.abs(video.currentTime - shownTime) > 0.02) {
          video.currentTime = shownTime;
        }
      }
      if (visible) frame = window.requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          prime();
          start();
        }
      },
      { rootMargin: "200px 0px" },
    );

    const changePreference = () => {
      setReducedMotion(preference.matches);
      video.pause();
      start();
    };

    setSource();
    changePreference();
    observer.observe(section);
    window.addEventListener("resize", start);
    window.addEventListener("touchstart", prime, { passive: true, once: true });
    video.addEventListener("loadedmetadata", start);
    phone.addEventListener("change", setSource);
    preference.addEventListener("change", changePreference);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", start);
      window.removeEventListener("touchstart", prime);
      video.removeEventListener("loadedmetadata", start);
      phone.removeEventListener("change", setSource);
      preference.removeEventListener("change", changePreference);
    };
  }, []);

  const features = (
    <ul
      className={
        reducedMotion
          ? "mt-6 flex flex-wrap gap-2"
          : "pointer-events-none absolute inset-x-4 bottom-28 flex flex-wrap justify-center gap-2 md:inset-x-auto md:bottom-auto md:right-8 md:top-1/2 md:w-80 md:-translate-y-1/2 md:flex-col md:items-stretch md:gap-3 lg:right-16"
      }
    >
      {FEATURES.map((feature, i) => (
        <li
          key={feature.en}
          ref={(el) => {
            featureRefs.current[i] = el;
          }}
          className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium md:rounded-2xl md:px-4 md:py-3 md:text-sm ${
            reducedMotion
              ? "border-border bg-card text-foreground"
              : "border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-md"
          }`}
        >
          <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald opacity-60 motion-reduce:hidden" />
            <span className="relative h-2 w-2 rounded-full bg-emerald" />
          </span>
          {say(feature)}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      ref={sectionRef}
      aria-label={language === "zh" ? "LED 显示屏" : "LED display screens"}
      className={
        reducedMotion ? "relative bg-background" : "relative h-[400svh] bg-background md:h-[460svh]"
      }
      data-scroll-video
    >
      <div
        data-scroll-video-pin
        className={
          reducedMotion
            ? "relative w-full"
            : "sticky top-16 h-[calc(100svh-4rem)] overflow-hidden bg-black"
        }
      >
        <video
          ref={videoRef}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={reducedMotion}
          aria-label={language === "zh" ? "LED 显示屏箱体视频" : "LED screen cabinet video"}
          className={
            reducedMotion
              ? "w-full"
              : "absolute inset-0 h-full w-full object-contain md:object-cover"
          }
        />

        {!reducedMotion && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/0 to-black/40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(0,0,0,0.7),rgba(0,0,0,0)_45%,rgba(0,0,0,0)_62%,rgba(0,0,0,0.55))] md:block"
            />

            {/* Chapter progress */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 grid grid-cols-4 gap-2 px-4 pt-4 sm:gap-3 sm:px-8 lg:px-16"
            >
              {CHAPTERS.map((chapter, i) => (
                <div
                  key={chapter.step.en}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className="opacity-40 transition-opacity duration-300"
                >
                  <p className="mb-2 flex items-baseline gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-xs">
                    <span className="text-emerald">{String(i + 1).padStart(2, "0")}</span>
                    {say(chapter.step)}
                  </p>
                  <div className="h-0.5 overflow-hidden rounded-full bg-white/20">
                    <div
                      ref={(el) => {
                        fillRefs.current[i] = el;
                      }}
                      className="h-full origin-left scale-x-0 bg-emerald"
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div
          className={
            reducedMotion
              ? "mx-auto max-w-3xl px-6 py-10"
              : "pointer-events-none absolute inset-x-0 top-16 px-5 sm:px-8 md:inset-x-auto md:left-0 md:top-1/2 md:w-[min(34rem,48%)] md:-translate-y-1/2 lg:pl-16"
          }
        >
          <div
            data-scroll-video-text
            className={reducedMotion ? "space-y-10" : "scroll-video-copy grid"}
          >
            {CHAPTERS.map((chapter, i) => (
              <div
                key={chapter.step.en}
                ref={(el) => {
                  chapterRefs.current[i] = el;
                }}
                className={reducedMotion ? "" : "[grid-area:1/1] will-change-transform"}
                style={reducedMotion || i === 0 ? undefined : { opacity: 0 }}
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm">
                  <span className="text-emerald">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mx-2 opacity-50">/</span>
                  {language === "zh"
                    ? "Mashariki Life · LED 显示屏"
                    : "Mashariki Life · LED displays"}
                </p>
                <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                  {say(chapter.title)}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed opacity-85 sm:mt-4 sm:text-base lg:text-lg">
                  {say(chapter.text)}
                </p>
                {reducedMotion && i === 1 && features}
              </div>
            ))}
          </div>
        </div>

        {!reducedMotion && (
          <>
            {features}
            <div
              ref={hintRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80"
            >
              {language === "zh" ? "向下滚动，查看内部" : "Scroll to look inside"}
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
