import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { GlassBadge } from "@/components/liquid-glass/glass-badge";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { GlassSlideToConfirm } from "@/components/liquid-glass/glass-slide-to-confirm";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { COPY, type Lang } from "./i18n";
import { initThreeBackground, type EcoSceneName, type EcoThreeController } from "./threeScene";

gsap.registerPlugin(ScrollTrigger);

function renderWords(text: string) {
  return text.split(/\s+/).map((word, idx, arr) => (
    <span key={`${word}-${idx}`}>
      <span className="word-mask">
        <span className="word-inner">{word}</span>
      </span>
      {idx < arr.length - 1 ? " " : ""}
    </span>
  ));
}

function PresenterTimer() {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    if (!timerOn) return undefined;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerOn]);

  const timerText = `${Math.floor(elapsedSec / 60)}:${String(elapsedSec % 60).padStart(2, "0")} / 3:00`;
  const timerTone =
    elapsedSec > 195
      ? "bg-red-600 text-white border-red-600"
      : elapsedSec >= 165
        ? "bg-emerald-700 text-white border-emerald-700"
        : "bg-white/75 text-neutral-800 border-black/15";

  return (
    <button
      type="button"
      className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${timerTone}`}
      title="Click: start/pause · Double-click: reset (3:00 target)"
      aria-label={`Presentation timer ${timerText}`}
      onClick={() => setTimerOn((v) => !v)}
      onDoubleClick={() => {
        setTimerOn(false);
        setElapsedSec(0);
      }}
    >
      {timerOn ? "● " : ""}
      {timerText}
    </button>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeSlide, setActiveSlide] = useState(1);
  const [activeHowTo, setActiveHowTo] = useState(0);
  const [activeBenefit, setActiveBenefit] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const threeRef = useRef<EcoThreeController | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const t = COPY[lang];

  useEffect(() => {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
    ScrollTrigger.refresh();
  }, [lang]);

  useEffect(() => {
    const cursorDot = cursorRef.current;
    let rafCursor = 0;

    if (cursorDot && window.matchMedia("(pointer: fine)").matches) {
      document.body.classList.add("has-pointer");
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let dotX = mouseX;
      let dotY = mouseY;

      const tickCursor = () => {
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
        if (Math.abs(mouseX - dotX) >= 0.15 || Math.abs(mouseY - dotY) >= 0.15) {
          rafCursor = requestAnimationFrame(tickCursor);
        } else {
          rafCursor = 0;
        }
      };

      const onMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        threeRef.current?.setPointer((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2);
        if (!rafCursor) rafCursor = requestAnimationFrame(tickCursor);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      rafCursor = requestAnimationFrame(tickCursor);

      return () => {
        if (rafCursor) cancelAnimationFrame(rafCursor);
        window.removeEventListener("mousemove", onMove);
      };
    }
    return undefined;
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    if (canvasRef.current) {
      threeRef.current = initThreeBackground(canvasRef.current);
    }

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e) => {
      ScrollTrigger.update();
      threeRef.current?.setScrollProgress(e.progress || 0);
    });
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.defaults({ ease: "power3.out", duration: 0.9 });

      // 1. Hero Entrance & Parallax
      gsap.from(".hero-title .line-inner", {
        yPercent: 105,
        rotateX: -28,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.15,
        stagger: 0.14,
        ease: "power4.out",
        delay: 0.12,
        clearProps: "transform,opacity,filter",
      });

      gsap.from(".hero-kicker, .hero-cta-wrap", {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.25,
        clearProps: "transform,opacity",
      });

      gsap.to(".hero-media", {
        scale: 1.18,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 2. Kinetic Statement & Floating Scenes
      gsap.from(".kinetic-display .display-inner", {
        yPercent: 105,
        rotateX: -32,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: "power4.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".kinetic-display",
          start: "top 90%",
          once: true,
        },
      });

      const displayLines = document.querySelectorAll(".kinetic-display .display-line");
      if (displayLines.length === 3) {
        gsap.to([displayLines[0], displayLines[2]], {
          xPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: ".kinetic-display",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(displayLines[1], {
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ".kinetic-display",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.to(".float-left", {
        yPercent: -24,
        ease: "none",
        scrollTrigger: {
          trigger: "#statement",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".float-right", {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: "#statement",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from("[data-reveal]", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#intro",
          start: "top 90%",
          once: true,
        },
      });

      // Word-by-word masked reveals
      document.querySelectorAll(".intro-quote, .hh-title, .archive-title").forEach((el) => {
        const words = el.querySelectorAll(".word-inner");
        if (!words.length) return;
        gsap.from(words, {
          yPercent: 108,
          rotateX: -20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });

      // 3. Pinned Horizontal Showcase
      const track = trackRef.current;
      const horizontalSection = document.getElementById("examples");
      if (track && horizontalSection) {
        const getScrollDistance = () => {
          const trackWidth = track.scrollWidth;
          const viewportOffset = track.parentElement?.getBoundingClientRect().left ?? 0;
          return Math.max(0, trackWidth - (window.innerWidth - viewportOffset));
        };

        let lastSlide = 1;
        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: horizontalSection,
            pin: ".horizontal-pin",
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            end: () => `+=${getScrollDistance() + window.innerHeight * 0.45}`,
            onUpdate: (self) => {
              threeRef.current?.setLoopProgress(self.progress);
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(8, Math.max(1, Math.round(self.progress * 7) + 1));
              if (idx !== lastSlide) {
                lastSlide = idx;
                setActiveSlide(idx);
              }
            },
          },
        });
      }

      // 4. Full-Bleed Parallax Breaks
      document.querySelectorAll(".parallax-break").forEach((section) => {
        const img = section.querySelector(".parallax-image");
        const masks = section.querySelectorAll(".parallax-headline .line-mask");
        const lines = section.querySelectorAll(".parallax-headline .line-inner");

        if (img) {
          gsap.to(img, {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (lines.length) {
          gsap.from(lines, {
            yPercent: 105,
            rotateX: -26,
            opacity: 0,
            duration: 1.0,
            stagger: 0.14,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          });
        }

        if (masks.length >= 2) {
          gsap.to(masks[0], {
            xPercent: -3.5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to(masks[1], {
            xPercent: 3.5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      // 5. Multi-Scene 3D Switching & Sub-Point Triggers
      const sceneTriggers: { trigger: string; scene: EcoSceneName }[] = [
        { trigger: "#statement", scene: "intro" },
        { trigger: "#examples", scene: "examples" },
        { trigger: "#how-to", scene: "howto" },
        { trigger: "#benefits", scene: "benefits" },
      ];

      sceneTriggers.forEach(({ trigger, scene }) => {
        ScrollTrigger.create({
          trigger,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => threeRef.current?.setActiveScene(scene),
          onEnterBack: () => threeRef.current?.setActiveScene(scene),
        });
      });

      document.querySelectorAll("#howto-list .story-card").forEach((card, idx) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => {
            setActiveHowTo(idx);
            threeRef.current?.setStepAngle(idx * (Math.PI / 3));
          },
          onEnterBack: () => {
            setActiveHowTo(idx);
            threeRef.current?.setStepAngle(idx * (Math.PI / 3));
          },
        });
      });

      document.querySelectorAll("#benefits-list .story-card").forEach((card, idx) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => {
            setActiveBenefit(idx);
            threeRef.current?.triggerEarthPulse();
          },
          onEnterBack: () => {
            setActiveBenefit(idx);
            threeRef.current?.triggerEarthPulse();
          },
        });
      });

      // 6. Outro + Expanding Green Circular Portal Reveal
      const portalTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#finale",
          pin: ".portal-pin",
          scrub: true,
          anticipatePin: 1,
          start: "top top",
          end: "+=150%",
        },
      });

      portalTl
        .to(
          ".portal-display",
          {
            scale: 1.08,
            letterSpacing: "-0.02em",
            ease: "power1.inOut",
            duration: 0.45,
          },
          0
        )
        .to(
          "#portal-ring",
          {
            clipPath: "circle(85% at 50% 50%)",
            ease: "power2.inOut",
            duration: 0.9,
          },
          0
        )
        .to(
          "#portal-reveal",
          {
            clipPath: "circle(85% at 50% 50%)",
            ease: "power2.inOut",
            duration: 1.0,
          },
          0.12
        )
        .from(
          ".portal-fg-center",
          {
            scale: 0.94,
            y: 22,
            duration: 0.45,
            ease: "power2.out",
          },
          0.55
        );
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      threeRef.current?.destroy();
    };
  }, []);

  const scrollToSection = (target: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.2 });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePledge = async () => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    try {
      localStorage.setItem("reuse26_pledged", new Date().toISOString());
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  return (
    <>
      <canvas ref={canvasRef} id="bg-3d" aria-hidden="true" />
      <div ref={cursorRef} className="cursor-dot" aria-hidden="true" />

      {/* Minimalist Sticky Navigation with Liquid GlassTabs */}
      <header className="site-nav" id="site-nav">
        <a
          href="#hero"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#hero");
          }}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span>REUSE.26</span>
        </a>

        <nav className="nav-right" aria-label="Primary">
          <a
            href="#intro"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#intro");
            }}
          >
            {t.nav_intro}
          </a>
          <a
            href="#examples"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#examples");
            }}
          >
            {t.nav_examples}
          </a>
          <a
            href="#how-to"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#how-to");
            }}
          >
            {t.nav_howto}
          </a>
          <a
            href="#benefits"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#benefits");
            }}
          >
            {t.nav_benefits}
          </a>

          <PresenterTimer />

          <GlassTabs
            aria-label="Language"
            size="sm"
            value={lang}
            onValueChange={(value) => setLang(value)}
            options={[
              { value: "en", label: "EN" },
              { value: "vi", label: "VI" },
            ]}
          />
        </nav>
      </header>

      <main>
        {/* 1. PURE FULL-BLEED HERO with Clear Liquid GlassButton */}
        <section className="hero" id="hero">
          <div className="hero-media-wrap">
            <img
              src="./assets/hero-eco.jpg"
              alt="Minimalist sunlit architectural space with recycled glass vessels and botanical centerpiece"
              className="hero-media"
            />
            <div className="hero-scrim" aria-hidden="true" />
          </div>

          <div className="hero-ui">
            <div className="hero-bottom">
              <div className="hero-tagline">
                <p className="hero-kicker">{t.hero_kicker}</p>
                <h1 className="hero-title">
                  <span className="line-mask">
                    <span className="line-inner">{t.hero_title_1}</span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner serif-italic">{t.hero_title_2}</span>
                  </span>
                </h1>
              </div>

              <div className="hero-cta-wrap">
                <GlassButton
                  size="lg"
                  tint={0.78}
                  aria-label={t.hero_scroll}
                  onClick={() => scrollToSection("#statement")}
                >
                  {t.hero_scroll}
                </GlassButton>
              </div>
            </div>
          </div>
        </section>

        {/* 2. KINETIC DISPLAY + FLOATING SCENES + INTRO (with 1 Liquid GlassBadge) */}
        <section className="statement-section" id="statement">
          <div className="poster-container statement-stage">
            <figure className="float-frame float-left" aria-hidden="true">
              <img src="./assets/scene-botanical.jpg" alt="" loading="lazy" decoding="async" />
            </figure>
            <figure className="float-frame float-right" aria-hidden="true">
              <img src="./assets/docx/image6.png" alt="" loading="lazy" decoding="async" />
            </figure>

            <div className="kinetic-display" aria-label="Recycle Single-Use Items">
              <div className="display-line">
                <span className="display-inner">{t.stmt_1}</span>
              </div>
              <div className="display-line">
                <span className="display-inner serif-accent">{t.stmt_2}</span>
              </div>
              <div className="display-line">
                <span className="display-inner">{t.stmt_3}</span>
              </div>
            </div>

            <div className="intro-grid relative" id="intro">
              <GlassBadge className="absolute -top-2.5 -right-2.5 bg-emerald-700 text-white">Reuse</GlassBadge>
              <div className="intro-left" data-reveal>
                <p className="section-eyebrow">{t.m1_eyebrow}</p>
                <p className="intro-quote">{renderWords(t.m1_quote)}</p>
              </div>

              <div className="intro-right" data-reveal>
                <p className="intro-lead">{t.m1_p1}</p>
                <p className="intro-body">{t.m1_p2}</p>
                <p className="intro-cta-line">{t.m1_p3}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PINNED HORIZONTAL SCROLL SHOWCASE — MỤC 2 */}
        <section className="horizontal-section" id="examples">
          <div className="horizontal-pin">
            <div className="horizontal-header poster-container">
              <div className="hh-left">
                <span className="section-eyebrow">{t.m2_eyebrow}</span>
                <h2 className="hh-title">{renderWords(t.m2_title)}</h2>
              </div>
              <div className="hh-right">
                <div className="slide-counter" aria-live="polite">
                  <span>{String(activeSlide).padStart(2, "0")}</span>
                  <span className="counter-sep">/</span>
                  <span>08</span>
                </div>
              </div>
            </div>

            <div className="horizontal-viewport">
              <div className="horizontal-track" id="horizontal-track" ref={trackRef}>
                {t.examples.map((item) => (
                  <article className="example-card" key={item.num} data-index={item.num}>
                    <div className="card-meta">
                      <span className="card-num">{item.num}</span>
                      <span className="card-cat">{item.cat}</span>
                    </div>
                    <div className="card-media mat-photo">
                      <img src={item.img} alt={item.alt} loading="lazy" decoding="async" />
                    </div>
                    <div className="card-body">
                      <h3 className="card-title">{item.title}</h3>
                      <p className="card-desc">{item.desc}</p>
                      <div className="card-ideas">
                        <span className="ideas-label">{t.ideas_label}</span>
                        <span className="ideas-text">{item.ideas}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="horizontal-footer poster-container">
              <div className="progress-track" aria-hidden="true">
                <div className="progress-fill" id="horizontal-progress" ref={progressFillRef} />
              </div>
              <span className="progress-hint">{t.m2_hint}</span>
            </div>
          </div>
        </section>

        {/* 4. FULL-BLEED PARALLAX BREAK 1: CRAFT STUDIO */}
        <section className="parallax-break" id="parallax-break">
          <div className="parallax-media-wrap">
            <img
              src="./assets/parallax-break.jpg"
              alt="Sustainable craft studio workbench with glass bottles, recycled paper, and botanicals"
              className="parallax-image"
              loading="lazy"
              decoding="async"
            />
            <div className="parallax-scrim" aria-hidden="true" />
          </div>

          <div className="parallax-content poster-container">
            <p className="parallax-eyebrow">{t.break_eyebrow}</p>
            <h2 className="parallax-headline">
              <span className="line-mask">
                <span className="line-inner">{t.break_line1}</span>
              </span>
              <span className="line-mask">
                <span className="line-inner serif-italic">{t.break_line2}</span>
              </span>
            </h2>
          </div>
        </section>

        {/* 5A. SCROLL-STORYTELLING — MỤC 3 (HOW TO RECYCLE · 3D SORTING SCULPTURE + GlassCard HUD) */}
        <section className="archive-section story-section" id="how-to">
          <div className="poster-container story-split">
            <div className="story-sticky" data-reveal>
              <span className="section-eyebrow">{t.m3_eyebrow}</span>
              <h2 className="archive-title">{renderWords(t.m3_title)}</h2>
              <p className="story-sub">{t.m3_sub}</p>

              <GlassCard tint={0.68} className="relative mt-6 inline-flex items-center gap-4 rounded-2xl px-5 py-3.5">
                <div className="flex items-baseline gap-1" aria-live="polite">
                  <span className="story-counter-num">{String(activeHowTo + 1).padStart(2, "0")}</span>
                  <span className="story-counter-total">/ 09</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
                  <span className="brand-dot" aria-hidden="true" />
                  <span>{t.scene_3d_sort}</span>
                </div>
              </GlassCard>
            </div>

            <div className="story-list" id="howto-list" role="list">
              {t.steps.map((step, idx) => (
                <article
                  key={step.num}
                  className={`story-card ${activeHowTo === idx ? "is-active" : ""}`}
                  data-step={step.num}
                  role="listitem"
                >
                  <div className="story-card-top">
                    <span className="row-num">{step.num}</span>
                    <span className="row-tag">{step.tag}</span>
                  </div>
                  <p className="story-card-text">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5B. FULL-BLEED PARALLAX BREAK 2: CLEANER OCEANS */}
        <section className="parallax-break parallax-ocean" id="parallax-ocean">
          <div className="parallax-media-wrap">
            <img
              src="./assets/scene-ocean.jpg"
              alt="Crystal-clear turquoise ocean meeting pristine white sand"
              className="parallax-image"
              loading="lazy"
              decoding="async"
            />
            <div className="parallax-scrim scrim-ocean" aria-hidden="true" />
          </div>

          <div className="parallax-content poster-container">
            <p className="parallax-eyebrow">{t.ocean_eyebrow}</p>
            <h2 className="parallax-headline">
              <span className="line-mask">
                <span className="line-inner">{t.ocean_line1}</span>
              </span>
              <span className="line-mask">
                <span className="line-inner serif-italic">{t.ocean_line2}</span>
              </span>
            </h2>
          </div>
        </section>

        {/* 5C. SCROLL-STORYTELLING — MỤC 4 (BENEFITS · 3D LIVING EARTH + GlassCard HUD) */}
        <section className="archive-section archive-benefits story-section" id="benefits">
          <div className="poster-container story-split">
            <div className="story-sticky" data-reveal>
              <span className="section-eyebrow">{t.m4_eyebrow}</span>
              <h2 className="archive-title">{renderWords(t.m4_title)}</h2>
              <p className="story-sub">{t.m4_sub}</p>

              <GlassCard tint={0.68} className="relative mt-6 flex max-w-sm items-center gap-3.5 rounded-2xl p-3">
                <img
                  src="./assets/scene-botanical.jpg"
                  alt="Sunlit conservatory with terracotta planters and recycled glass vessels"
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700" aria-live="polite">
                    <span className="visual-cap-num">{String(activeBenefit + 1).padStart(2, "0")}</span>
                    <span className="text-neutral-500">/ 05</span>
                    <span className="brand-dot ml-1" aria-hidden="true" />
                    <span>{t.scene_3d_earth}</span>
                  </div>
                  <p className="text-xs leading-snug text-neutral-600">{t.vis_caption}</p>
                </div>
              </GlassCard>
            </div>

            <div className="story-list" id="benefits-list" role="list">
              {t.benefits.map((item, idx) => (
                <article
                  key={item.num}
                  className={`story-card benefit-card ${activeBenefit === idx ? "is-active" : ""}`}
                  data-benefit={item.num}
                  role="listitem"
                >
                  <div className="story-card-top">
                    <span className="row-num">{item.num}</span>
                    <span className="benefit-pill">{item.tag}</span>
                  </div>
                  <h3 className="benefit-title">{item.title}</h3>
                  <p className="benefit-desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. OUTRO + EXPANDING GREEN CIRCULAR PORTAL with GlassSlideToConfirm & GlassButton */}
        <section className="portal-section" id="finale">
          <div className="portal-pin">
            <div className="portal-base">
              <div className="portal-base-inner poster-container">
                <span className="section-eyebrow">{t.outro_eyebrow}</span>
                <h2 className="portal-display">
                  <span>{t.outro_l1}</span>
                  <span className="serif-accent">{t.outro_l2}</span>
                </h2>
                <p className="portal-sub">{t.outro_sub}</p>
              </div>
            </div>

            <div className="portal-green-ring" id="portal-ring" aria-hidden="true" />
            <div className="portal-reveal" id="portal-reveal">
              <img
                src="./assets/finale-nature.jpg"
                alt="Vibrant green meadow with sunlit daisy flower symbolizing a thriving recycled planet"
                className="portal-bg"
                decoding="async"
              />
              <div className="portal-scrim" aria-hidden="true" />

              <div className="portal-foreground poster-container">
                <div className="portal-fg-top">
                  <span className="pill-tag pill-light">{t.finale_badge}</span>
                </div>

                <div className="portal-fg-center">
                  <h2 className="portal-fg-title">
                    {t.finale_title_1}
                    <br />
                    {t.finale_title_2}
                  </h2>
                  <p className="portal-fg-sub mb-6">{t.finale_sub}</p>

                  <div className="mx-auto flex max-w-sm justify-center">
                    <GlassSlideToConfirm
                      size="md"
                      className="bg-white/80 shadow-lg backdrop-blur-md"
                      fillClassName="bg-emerald-600 text-white"
                      pendingLabel={t.pledge_pending}
                      successLabel={t.pledge_done}
                      onConfirm={handlePledge}
                    >
                      {t.pledge_prompt}
                    </GlassSlideToConfirm>
                  </div>
                </div>

                <footer className="portal-credits">
                  <div className="credits-group">
                    <span className="credits-label">{t.credits_label}</span>
                    <p className="credits-names">
                      Phương Thủy · Mai · Diễm · Tuyền · Minh Huyền · Ngân · Thanh Huyền
                    </p>
                  </div>
                  <GlassButton
                    size="lg"
                    tint={0.78}
                    aria-label={t.back_top}
                    onClick={() => scrollToSection("#hero")}
                  >
                    {t.back_top}
                  </GlassButton>
                </footer>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
