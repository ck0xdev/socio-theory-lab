"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { Scope } from "animejs";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { animate, createMotionScope, spring, stagger } from "@/lib/anime";
import { REVIEWS, type ReviewItem } from "@/data/site-content";
import { Preloader } from "@/components/ui/preloader";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { FloatingWhatsapp } from "@/components/ui/floating-whatsapp";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { RosterBar } from "@/components/sections/roster-bar";
import { ArchetypesSection } from "@/components/sections/archetypes-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ShiftSection } from "@/components/sections/shift-section";
import { ResultsSection } from "@/components/sections/results-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { OnboardingSection } from "@/components/sections/onboarding-section";
import { TeamSection } from "@/components/sections/team-section";
import { FaqsSection } from "@/components/sections/faqs-section";
import { LocationSection } from "@/components/sections/location-section";
import { ContactSection } from "@/components/sections/contact-section";

const DESKTOP_SCRUB_QUERY =
  "(min-width: 1121px), (min-width: 961px) and (hover: hover) and (pointer: fine)";

function getIstHoursState() {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());

    let weekday = "";
    let hour = "0";
    let minute = "0";
    for (const part of parts) {
      if (part.type === "weekday") weekday = part.value;
      if (part.type === "hour") hour = part.value;
      if (part.type === "minute") minute = part.value;
    }

    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const day = dayMap[weekday] ?? -1;
    const mins = parseInt(hour, 10) * 60 + parseInt(minute, 10);
    if (Number.isNaN(mins)) return { day, open: false };

    let open = false;
    if (day >= 1 && day <= 5) open = mins >= 570 && mins < 1170;
    if (day === 6) open = mins >= 690 && mins < 1110;

    return { day, open };
  } catch {
    return { day: -1, open: false };
  }
}

export function SocioTheoryLabSite() {
  const rootRef = useRef<HTMLDivElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const prePhoneRef = useRef<HTMLDivElement>(null);
  const preEnterRef = useRef<HTMLButtonElement>(null);
  const preCurtainRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const waRef = useRef<HTMLAnchorElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  const laptopScreenRef = useRef<HTMLDivElement>(null);
  const publishBtnRef = useRef<HTMLButtonElement>(null);
  const publishRippleRef = useRef<HTMLSpanElement>(null);
  const shiftDayRef = useRef<HTMLElement>(null);
  const screenCursorRef = useRef<HTMLDivElement>(null);

  const quotesSliderRef = useRef<HTMLDivElement>(null);
  const reviewDialogRef = useRef<HTMLDialogElement>(null);
  const dragDistRef = useRef(0);

  const stageWordRef = useRef<HTMLDivElement>(null);
  const stageTitleRef = useRef<HTMLHeadingElement>(null);
  const stageNarrativeRef = useRef<HTMLParagraphElement>(null);
  const stageOutcomeRef = useRef<HTMLSpanElement>(null);

  const animeScopeRef = useRef<Scope | null>(null);
  const enteredRef = useRef(false);
  const enterTimersRef = useRef<number[]>([]);
  const onboardingTriggerRef = useRef<ScrollTrigger | null>(null);

  const [preloaderReady, setPreloaderReady] = useState(false);
  const [preloaderBuzzing, setPreloaderBuzzing] = useState(false);
  const [preloaderHasNotif, setPreloaderHasNotif] = useState(false);
  const [preloaderLeaving, setPreloaderLeaving] = useState(false);
  const [preloaderHidden, setPreloaderHidden] = useState(false);

  const [isLoaded, setIsLoaded] = useState(false);
  const [playHero, setPlayHero] = useState(false);
  const [isReadyForScroll, setIsReadyForScroll] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>("");
  const [isPublished, setIsPublished] = useState(false);
  const [activeReviewDot, setActiveReviewDot] = useState(0);
  const [activeReview, setActiveReview] = useState<ReviewItem>(REVIEWS[0]);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const activeStepIdxRef = useRef(0);
  const [hoursState, setHoursState] = useState<{ day: number; open: boolean }>({
    day: -1,
    open: false,
  });

  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    if (isLoaded) {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [lenis, isLoaded]);

  const releasePage = useCallback((wasSkipped: boolean) => {
    [headerRef.current, mainRef.current, footerRef.current, waRef.current].forEach(
      (el) => el?.removeAttribute("inert"),
    );
    setIsLoaded(true);

    const activeLenis = lenisRef.current;
    const hash = window.location.hash;
    let hashTarget: HTMLElement | null = null;
    if (hash && hash.length > 1) {
      try {
        const rawId = decodeURIComponent(hash.slice(1));
        hashTarget = rawId ? document.getElementById(rawId) : null;
      } catch {}
    }
    if (hashTarget) {
      if (activeLenis) {
        activeLenis.scrollTo(hashTarget, { offset: -72, immediate: true });
      } else {
        hashTarget.scrollIntoView();
      }
    } else if (!wasSkipped) {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const scope = createMotionScope(rootRef, (self) => {
      self?.add("pulseNotif", () => {
        if (self.matches.reduceMotion) return;
        animate("#preNotif", {
          scale: [
            { to: 1.02, duration: 160, ease: "outQuad" },
            { to: 1, ease: spring({ stiffness: 360, damping: 24 }) },
          ],
        });
      });

      self?.add("springPublishBtn", () => {
        if (self.matches.reduceMotion || !publishBtnRef.current) return;
        animate(publishBtnRef.current, {
          scale: [
            { to: 0.9, duration: 90, ease: "outQuad" },
            { to: 1, ease: spring({ stiffness: 420, damping: 22 }) },
          ],
        });
      });

      self?.add("animateStageCopy", () => {
        if (self.matches.reduceMotion) return;
        const targets = [
          stageWordRef.current,
          stageTitleRef.current,
          stageNarrativeRef.current,
          stageOutcomeRef.current,
        ].filter(Boolean) as HTMLElement[];
        if (!targets.length) return;
        animate(targets, {
          y: { from: 8, to: 0 },
          opacity: { from: 0, to: 1 },
          duration: 340,
          delay: stagger(40),
          ease: "outQuad",
        });
      });
    });

    animeScopeRef.current = scope;
    return () => {
      scope.revert();
      animeScopeRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove("no-js");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!prefersReduced) {
      document.documentElement.classList.add("anim");
      document.documentElement.classList.remove("no-anim");
    } else {
      document.documentElement.classList.add("no-anim");
      document.documentElement.classList.remove("anim");
    }

    const skip = document.documentElement.classList.contains("skip-preloader");
    const lockedRegions = [
      headerRef.current,
      mainRef.current,
      footerRef.current,
      waRef.current,
    ];

    if (skip) {
      const t = window.setTimeout(() => {
        setPreloaderHidden(true);
        releasePage(true);
        setPlayHero(true);
        setIsReadyForScroll(true);
      }, 0);
      return () => window.clearTimeout(t);
    }

    lockedRegions.forEach((el) => el?.setAttribute("inert", ""));
    const readyTimer = window.setTimeout(() => setPreloaderReady(true), 0);

    if (prefersReduced) {
      const reducedTimer = window.setTimeout(() => {
        setPreloaderHasNotif(true);
        preEnterRef.current?.focus({ preventScroll: true });
      }, 0);
      return () => {
        window.clearTimeout(readyTimer);
        window.clearTimeout(reducedTimer);
      };
    }

    const buzzTimer = window.setTimeout(() => setPreloaderBuzzing(true), 1000);
    const notifTimer = window.setTimeout(() => {
      setPreloaderHasNotif(true);
      animeScopeRef.current?.methods.pulseNotif?.();
      preEnterRef.current?.focus({ preventScroll: true });
    }, 1600);

    return () => {
      window.clearTimeout(readyTimer);
      window.clearTimeout(buzzTimer);
      window.clearTimeout(notifTimer);
    };
  }, [releasePage]);

  useEffect(() => {
    return () => {
      enterTimersRef.current.forEach((id) => window.clearTimeout(id));
      enterTimersRef.current = [];
    };
  }, []);

  const enterSite = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    try {
      sessionStorage.setItem("stl_entered", "1");
    } catch {}
    setPreloaderLeaving(true);

    const heroTimer = window.setTimeout(() => {
      setPlayHero(true);
    }, 220);

    const releaseTimer = window.setTimeout(() => {
      setPreloaderHidden(true);
      releasePage(false);
      setIsReadyForScroll(true);
    }, 850);

    enterTimersRef.current.push(heroTimer, releaseTimer);
  }, [releasePage]);

  useEffect(() => {
    const onScroll = () => {
      headerRef.current?.classList.toggle("is-scrolled", window.scrollY > 80);
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        progressRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let unsubscribeLenis: (() => void) | undefined;
    if (lenis) {
      unsubscribeLenis = lenis.on("scroll", onScroll);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      unsubscribeLenis?.();
    };
  }, [lenis]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNavId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!window.matchMedia("(pointer: fine)").matches || prefersReduced) return;

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-cursor");
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      if (Math.abs(x - rx) > 0.2 || Math.abs(y - ry) > 0.2) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      document.documentElement.classList.add("has-cursor");
      x = e.clientX;
      y = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(loop);
    };

    const onTouchStart = () => {
      document.documentElement.classList.remove("has-cursor");
    };

    const hoverSel =
      "a, button, summary, .archetype, .quote-item, .process-pill-btn, .story-seg, .slider-dot, .review-close";
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(hoverSel)) ring.classList.add("is-active");
    };
    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(hoverSel)) ring.classList.remove("is-active");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  useEffect(() => {
    const sync = () => setHoursState(getIstHoursState());
    const initTimer = window.setTimeout(sync, 0);
    const interval = window.setInterval(sync, 60000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(interval);
    };
  }, []);

  const selectStep = useCallback((idx: number, fromClick: boolean) => {
    if (fromClick && onboardingTriggerRef.current) {
      const st = onboardingTriggerRef.current;
      const targetProgress = (idx + 0.5) / 7;
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetScroll, { duration: 0.75 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
      return;
    }

    if (idx === activeStepIdxRef.current && !fromClick) return;
    activeStepIdxRef.current = idx;
    setActiveStepIdx(idx);
    animeScopeRef.current?.methods.animateStageCopy?.();
  }, []);

  useGSAP(
    () => {
      if (!playHero) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const heroIntro = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroIntro
        .from("header.site-header", { y: -84, autoAlpha: 0, duration: 0.8 }, 0)
        .from(".hero-kicker", { autoAlpha: 0, x: -16, duration: 0.7 }, 0.1)
        .fromTo(
          ".hero h1 .line-inner",
          { yPercent: 110, y: 0 },
          { yPercent: 0, y: 0, duration: 1.1, stagger: 0.14, ease: "power4.out" },
          0.18,
        )
        .from(".hero .lead", { y: 26, autoAlpha: 0, duration: 0.8 }, 0.55)
        .from(".hero .actions-row", { y: 22, autoAlpha: 0, duration: 0.8 }, 0.68)
        .from(
          ".hero-metrics > div",
          { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.1 },
          0.78,
        )
        .from(".hero-showcase", { y: 32, autoAlpha: 0, duration: 0.95 }, 0.42)
        .from(".hero-scroll-cue", { autoAlpha: 0, duration: 0.9 }, 1.05);
    },
    { scope: rootRef, dependencies: [playHero] },
  );

  useGSAP(
    () => {
      if (!isReadyForScroll) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (prefersReduced) return;

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_SCRUB_QUERY, () => {
        const screenBody = document.querySelector<HTMLElement>(".screen-body");
        const cursor = screenCursorRef.current;
        const publishBtn = publishBtnRef.current;
        const publishRipple = publishRippleRef.current;
        const shiftDay = shiftDayRef.current;
        const phones = gsap.utils.toArray<HTMLElement>(".phone");
        const notifs = gsap.utils.toArray<HTMLElement>(".notif");
        const day = { v: 90 };

        if (!screenBody || !cursor || !publishBtn || !publishRipple || !shiftDay) {
          return;
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "#shiftPin",
            start: "top top",
            end: "+=170%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setIsPublished(self.progress > 0.45),
          },
        });

        tl.fromTo(
          day,
          { v: 0 },
          {
            v: 90,
            duration: 0.45,
            ease: "none",
            onUpdate: () => {
              shiftDay.textContent = String(Math.round(day.v)).padStart(2, "0");
            },
          },
          0,
        )
          .fromTo("#shiftBarFill", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "none" }, 0)
          .fromTo(
            cursor,
            {
              x: () => screenBody.offsetWidth * 0.1,
              y: () => screenBody.offsetHeight * 0.16,
              autoAlpha: 0,
            },
            { autoAlpha: 1, duration: 0.06 },
            0.05,
          )
          .to(
            cursor,
            {
              x: () => publishBtn.offsetLeft + publishBtn.offsetWidth * 0.42,
              y: () => publishBtn.offsetTop + publishBtn.offsetHeight * 0.3,
              duration: 0.2,
              ease: "power1.inOut",
            },
            0.13,
          )
          .to(cursor, { scale: 0.82, duration: 0.05 }, 0.37)
          .to(cursor, { scale: 1, duration: 0.06 }, 0.43)
          .to(publishBtn, { scale: 0.9, duration: 0.05 }, 0.38)
          .to(publishBtn, { scale: 1, duration: 0.06 }, 0.44)
          .fromTo(
            publishRipple,
            { scale: 0.4, autoAlpha: 0 },
            {
              scale: 0.4,
              autoAlpha: 1,
              duration: 0.01,
              ease: "none",
              immediateRender: true,
            },
            0.41,
          )
          .fromTo(
            publishRipple,
            { scale: 0.4, autoAlpha: 1 },
            {
              scale: 2.6,
              autoAlpha: 0,
              duration: 0.16,
              ease: "power2.out",
              immediateRender: false,
            },
            0.42,
          )
          .to({}, { duration: 0.03 }, 0.45);

        phones.forEach((p, i) => {
          tl.fromTo(
            p,
            { y: 130, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.16, ease: "power2.out" },
            0.5 + i * 0.07,
          );
        });
        notifs.forEach((n, i) => {
          tl.fromTo(
            n,
            { scale: 0.5, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.1, ease: "back.out(2)" },
            0.54 + i * 0.04,
          );
        });
        tl.to({}, { duration: 0.12 }, 1.02);

        const floats = gsap.utils
          .toArray<HTMLElement>(".phone-inner")
          .map((el, i) =>
            gsap.to(el, {
              y: 7,
              duration: 2.2 + i * 0.35,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
            }),
          );

        return () => {
          floats.forEach((f) => f.kill());
          setIsPublished(false);
        };
      });

      mm.add(DESKTOP_SCRUB_QUERY, () => {
        const st = ScrollTrigger.create({
          trigger: "#onboardingPin",
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextIdx = Math.min(6, Math.max(0, Math.floor(self.progress * 7)));
            selectStep(nextIdx, false);
          },
        });
        onboardingTriggerRef.current = st;

        return () => {
          onboardingTriggerRef.current = null;
          st.kill();
        };
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        end: "max",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: true,
          });
          batch.forEach((el) => {
            const draws = el.querySelectorAll("[data-draw]");
            if (draws.length) {
              gsap.fromTo(
                draws,
                { strokeDashoffset: 1 },
                { strokeDashoffset: 0, duration: 1.1, stagger: 0.12, ease: "power2.out" },
              );
            }
            const grows = el.querySelectorAll("[data-grow]");
            if (grows.length) {
              gsap.fromTo(
                grows,
                { scaleY: 0, transformOrigin: "center bottom" },
                { scaleY: 1, duration: 0.9, ease: "power3.out" },
              );
            }
            const fills = el.querySelectorAll("[data-fill]");
            if (fills.length) {
              gsap.fromTo(
                fills,
                { scaleX: 0 },
                { scaleX: 1, duration: 1.1, ease: "power3.out" },
              );
            }
          });
        },
      });

      document.querySelectorAll(".section-head").forEach((head) => {
        const h2 = head.querySelector("h2");
        if (h2) {
          gsap.from(h2, {
            yPercent: 30,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: head, start: "top 85%", end: "max", once: true },
          });
        }
        const rule = head.querySelector("[data-rule]");
        if (rule) {
          gsap.from(rule, {
            scaleX: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: head, start: "top 85%", end: "max", once: true },
          });
        }
      });

      gsap.to(".hero > .wrap", {
        y: -70,
        autoAlpha: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "85% top",
          scrub: 0.5,
        },
      });

      document.querySelectorAll<HTMLElement>(".stat, .hero-metric-val").forEach((el) => {
        const raw = el.textContent?.trim() ?? "";
        const m = raw.match(/^([+-]?)([\d,]+)(%?)$/);
        if (!m) return;
        const target = parseInt(m[2].replace(/,/g, ""), 10);
        const pre = m[1];
        const suf = m[3] || "";
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          end: "max",
          once: true,
          onEnter: () => {
            const o = { v: 0 };
            gsap.to(o, {
              v: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = pre + Math.round(o.v).toLocaleString("en-US") + suf;
              },
            });
          },
        });
      });

      ScrollTrigger.sort();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      }
      ScrollTrigger.refresh();
    },
    { scope: rootRef, dependencies: [isReadyForScroll, selectStep] },
  );

  useEffect(() => {
    const slider = quotesSliderRef.current;
    const dialog = reviewDialogRef.current;
    if (!slider || !dialog) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const getStep = () => {
      const firstCard = slider.querySelector<HTMLElement>(".quote-item");
      return firstCard ? firstCard.offsetWidth + 16 : 320;
    };
    const getSetWidth = () => REVIEWS.length * getStep();

    const jumpInstant = (left: number) => {
      const prevSnap = slider.style.scrollSnapType;
      const prevBeh = slider.style.scrollBehavior;
      slider.style.scrollSnapType = "none";
      slider.style.scrollBehavior = "auto";
      slider.scrollLeft = left;
      void slider.offsetWidth;
      slider.style.scrollSnapType = prevSnap;
      slider.style.scrollBehavior = prevBeh;
    };

    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    let paused = false;

    const syncDots = () => {
      const step = getStep();
      const setW = getSetWidth();
      if (!dragging && setW > 0 && slider.scrollLeft >= setW + step * 0.25) {
        jumpInstant(slider.scrollLeft - setW);
      }
      const idx =
        setW > 0 ? Math.round((slider.scrollLeft % setW) / step) % REVIEWS.length : 0;
      setActiveReviewDot(idx);
    };

    const slideNext = () => {
      const step = getStep();
      const setW = getSetWidth();
      if (setW > 0 && slider.scrollLeft >= setW - 4) {
        jumpInstant(slider.scrollLeft - setW);
      }
      slider.scrollBy({
        left: step,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      dragging = true;
      dragDistRef.current = 0;
      startX = e.clientX;
      startLeft = slider.scrollLeft;
      slider.classList.add("is-dragging");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      dragDistRef.current = Math.abs(dx);
      const setW = getSetWidth();
      let next = startLeft - dx;
      if (next < 0) {
        startLeft += setW;
        next += setW;
      } else if (next >= setW * 2 - slider.clientWidth) {
        startLeft -= setW;
        next -= setW;
      }
      slider.scrollLeft = next;
    };

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      slider.classList.remove("is-dragging");
      syncDots();
    };

    const onMouseEnter = () => {
      paused = true;
    };
    const onMouseLeave = () => {
      paused = false;
    };
    const onFocusIn = () => {
      paused = true;
    };
    const onFocusOut = () => {
      paused = false;
    };

    slider.addEventListener("scroll", syncDots, { passive: true });
    slider.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    slider.addEventListener("mouseenter", onMouseEnter);
    slider.addEventListener("mouseleave", onMouseLeave);
    slider.addEventListener("focusin", onFocusIn);
    slider.addEventListener("focusout", onFocusOut);

    const autoInterval = !prefersReduced
      ? window.setInterval(() => {
          if (!paused && !dragging && !dialog.open) slideNext();
        }, 4200)
      : undefined;

    return () => {
      if (autoInterval) window.clearInterval(autoInterval);
      slider.removeEventListener("scroll", syncDots);
      slider.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      slider.removeEventListener("mouseenter", onMouseEnter);
      slider.removeEventListener("mouseleave", onMouseLeave);
      slider.removeEventListener("focusin", onFocusIn);
      slider.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#") || href.length < 2) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePublishClick = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const desktopScrub =
      !prefersReduced && window.matchMedia(DESKTOP_SCRUB_QUERY).matches;
    if (!desktopScrub) {
      setIsPublished((prev) => !prev);
    }
    if (!prefersReduced) {
      animeScopeRef.current?.methods.springPublishBtn?.();
      if (publishRippleRef.current) {
        gsap.fromTo(
          publishRippleRef.current,
          { scale: 0.4, autoAlpha: 1 },
          { scale: 2.6, autoAlpha: 0, duration: 0.55, ease: "power2.out" },
        );
      }
    }
  };

  const handleReviewDotClick = (idx: number) => {
    const slider = quotesSliderRef.current;
    if (!slider) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const firstCard = slider.querySelector<HTMLElement>(".quote-item");
    const step = firstCard ? firstCard.offsetWidth + 16 : 320;
    const setW = REVIEWS.length * step;
    if (slider.scrollLeft >= setW) {
      const prevSnap = slider.style.scrollSnapType;
      const prevBeh = slider.style.scrollBehavior;
      slider.style.scrollSnapType = "none";
      slider.style.scrollBehavior = "auto";
      slider.scrollLeft -= setW;
      void slider.offsetWidth;
      slider.style.scrollSnapType = prevSnap;
      slider.style.scrollBehavior = prevBeh;
    }
    slider.scrollTo({
      left: idx * step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const handleOpenReview = (review: ReviewItem) => {
    if (dragDistRef.current > 6) return;
    setActiveReview(review);
    const dialog = reviewDialogRef.current;
    if (!dialog || dialog.open) return;
    try {
      dialog.showModal();
    } catch {}
  };

  return (
    <div ref={rootRef}>
      {!preloaderHidden && (
        <Preloader
          preloaderRef={preloaderRef}
          prePhoneRef={prePhoneRef}
          preEnterRef={preEnterRef}
          preCurtainRef={preCurtainRef}
          ready={preloaderReady}
          buzzing={preloaderBuzzing}
          hasNotif={preloaderHasNotif}
          leaving={preloaderLeaving}
          onEnter={enterSite}
        />
      )}

      <CustomCursor dotRef={cursorDotRef} ringRef={cursorRingRef} />
      <div
        ref={progressRef}
        className="scroll-progress"
        id="scrollProgress"
        aria-hidden="true"
      />

      <SiteHeader
        headerRef={headerRef}
        menuOpen={menuOpen}
        activeNavId={activeNavId}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onAnchorClick={handleAnchorClick}
      />

      <main ref={mainRef}>
        <HeroSection onAnchorClick={handleAnchorClick} />
        <RosterBar />
        <ArchetypesSection />
        <ServicesSection />
        <ShiftSection
          laptopScreenRef={laptopScreenRef}
          screenCursorRef={screenCursorRef}
          publishBtnRef={publishBtnRef}
          publishRippleRef={publishRippleRef}
          shiftDayRef={shiftDayRef}
          isPublished={isPublished}
          onPublishClick={handlePublishClick}
        />
        <ResultsSection />
        <TestimonialsSection
          quotesSliderRef={quotesSliderRef}
          reviewDialogRef={reviewDialogRef}
          activeReviewDot={activeReviewDot}
          activeReview={activeReview}
          onOpenReview={handleOpenReview}
          onSelectDot={handleReviewDotClick}
        />
        <OnboardingSection
          activeStepIdx={activeStepIdx}
          stageWordRef={stageWordRef}
          stageTitleRef={stageTitleRef}
          stageNarrativeRef={stageNarrativeRef}
          stageOutcomeRef={stageOutcomeRef}
          onSelectStep={selectStep}
        />
        <TeamSection />
        <FaqsSection />
        <LocationSection hoursState={hoursState} />
        <ContactSection />
      </main>

      <SiteFooter footerRef={footerRef} onAnchorClick={handleAnchorClick} />
      <FloatingWhatsapp waRef={waRef} />
    </div>
  );
}
