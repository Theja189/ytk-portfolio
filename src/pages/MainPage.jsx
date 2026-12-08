
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Layers3,
  Sparkles,
  Mail,
  Menu,
  X,
  GraduationCap,
  BriefcaseBusiness,
  Globe2,
  Palette,
  Database,
  Monitor,
  Terminal,
  ChevronUp,
} from "lucide-react";

import profilePhoto from "../assets/theja-profile.jpg";
import "./MainPage.css";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Journey", "journey"],
  ["Contact", "contact"],
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "GSAP",
      "Responsive Design",
    ],
  },
  {
    title: "Backend Development",
    icon: Terminal,
    skills: ["Python", "Flask", "FastAPI", "REST APIs"],
  },
  {
    title: "AI & Machine Learning",
    icon: Sparkles,
    skills: ["NumPy", "Pandas", "Scikit-learn", "NLP", "TF-IDF"],
  },
  {
    title: "Database & Tools",
    icon: Database,
    skills: ["MySQL", "MongoDB", "Git", "GitHub", "VS Code"],
  },
  {
    title: "UI/UX & Creative Technology",
    icon: Palette,
    skills: [
      "UI/UX Design",
      "Three.js",
      "React Three Fiber",
      "Video Editing",
    ],
  },
];

/* =========================================
   PROJECTS DATA
========================================= */

const projects = [
  {
    number: "01",
    name: "RentPoint",
    subtitle: "House Rent Prediction & Discovery System",
    category: "FULL-STACK DEVELOPMENT · MACHINE LEARNING",
    description:
      "A full-stack property rental platform that combines property discovery with machine-learning-based rental price estimation.",
    highlights: [
      "Explore, search, filter and view property listings",
      "Predict rental prices using property and location attributes",
      "Integrate frontend, backend, database and ML components",
    ],
    stack: [
      "Python",
      "Flask",
      "React.js",
      "MySQL",
      "Machine Learning",
      "Cloudinary",
    ],
    accent: "mint",
    visual: "rent",
    status: "FINAL-YEAR PROJECT",
    label: "PROPERTY INTELLIGENCE",
  },
  {
    number: "02",
    name: "AI-Based Plagiarism Detection",
    subtitle: "Intelligent Academic Document Analysis",
    category: "ARTIFICIAL INTELLIGENCE · NLP",
    description:
      "An AI-based document analysis application that identifies potential plagiarism by comparing textual similarities between documents.",
    highlights: [
      "Preprocess and analyse academic document content",
      "Apply TF-IDF vectorization and cosine similarity",
      "Display document similarity results through Streamlit",
    ],
    stack: [
      "Python",
      "Streamlit",
      "Scikit-learn",
      "NLP",
      "TF-IDF",
      "Cosine Similarity",
    ],
    accent: "blue",
    visual: "ai",
    status: "INTELLIGENT SYSTEM",
    label: "LANGUAGE ANALYSIS",
  },
  {
    number: "03",
    name: "TextShrink",
    subtitle: "AI-Powered Document Summarizer",
    category: "GENERATIVE AI · FULL-STACK DEVELOPMENT",
    description:
      "An AI-powered document summarization application that generates concise summaries from lengthy documents using Transformer-based models.",
    highlights: [
      "Generate summaries using Hugging Face Transformer models",
      "Process TXT, PDF and DOCX document formats",
      "Connect a FastAPI backend with a React frontend",
    ],
    stack: [
      "Python",
      "React.js",
      "FastAPI",
      "Hugging Face Transformers",
    ],
    accent: "violet",
    visual: "document",
    status: "SMART DOCUMENTS",
    label: "DOCUMENT INTELLIGENCE",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <i />
        {eyebrow}
      </span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

/* =========================================
   PROJECT VISUAL
========================================= */

function ProjectVisual({ type }) {
  return (
    <div
      className={`project-visual project-visual--${type}`}
      aria-hidden="true"
    >
      <style>{`
        .project-visual .pv-scene {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          perspective: 900px;
          overflow: hidden;
        }
        .project-visual .pv-orbit {
          position: absolute;
          width: 74%;
          height: 34%;
          border: 1px solid currentColor;
          border-radius: 50%;
          opacity: .22;
          transform: rotate(-23deg);
          animation: pv-orbit 12s linear infinite;
        }
        .project-visual .pv-orbit--two {
          width: 60%;
          height: 25%;
          transform: rotate(35deg);
          animation-direction: reverse;
          animation-duration: 16s;
        }
        .project-visual--rent { color: #8ce8c2; }
        .project-visual--ai { color: #8bbcff; }
        .project-visual--document { color: #c2a0ff; }

        /* RentPoint: floating architectural model */
        .pv-house-wrap {
          position: relative;
          width: 190px;
          height: 160px;
          transform-style: preserve-3d;
          animation: pv-house-float 5s ease-in-out infinite;
        }
        .pv-house {
          position: absolute;
          width: 116px;
          height: 82px;
          left: 37px;
          top: 48px;
          background: linear-gradient(145deg, #eafff5, #8bdcbd 58%, #398d78);
          border: 1px solid rgba(255,255,255,.85);
          border-radius: 5px;
          box-shadow: 18px 18px 35px rgba(0,0,0,.28), inset -12px -8px 20px rgba(15,78,66,.18);
          transform: rotateY(-24deg) rotateX(5deg);
        }
        .pv-house::before {
          content: "";
          position: absolute;
          left: -9px;
          top: -34px;
          width: 132px;
          height: 45px;
          background: linear-gradient(145deg, #f7fffb, #71c9a9);
          clip-path: polygon(50% 0,100% 75%,91% 100%,9% 100%,0 75%);
          filter: drop-shadow(0 5px 5px rgba(0,0,0,.2));
        }
        .pv-house::after {
          content: "";
          position: absolute;
          left: 47px;
          bottom: 0;
          width: 23px;
          height: 43px;
          border-radius: 12px 12px 0 0;
          background: linear-gradient(90deg,#285e55,#4b9b82);
          box-shadow: -34px -18px 0 -5px rgba(255,255,255,.7), 36px -18px 0 -5px rgba(255,255,255,.7);
        }
        .pv-house-base {
          position: absolute;
          width: 155px;
          height: 48px;
          left: 17px;
          top: 119px;
          border: 1px solid rgba(151,244,208,.5);
          border-radius: 50%;
          background: radial-gradient(ellipse,rgba(102,224,177,.28),rgba(102,224,177,0) 68%);
          transform: rotateX(68deg);
        }
        .pv-pin {
          position: absolute;
          width: 17px;
          height: 17px;
          border: 2px solid #fff;
          border-radius: 50% 50% 50% 0;
          background: #53d9a5;
          box-shadow: 0 0 18px rgba(83,217,165,.8);
          transform: rotate(-45deg);
          animation: pv-pin 2.8s ease-in-out infinite;
        }
        .pv-pin::after {
          content: "";
          position: absolute;
          width: 5px; height: 5px;
          left: 4px; top: 4px;
          border-radius: 50%; background: #fff;
        }
        .pv-pin--one { top: 20px; right: 28px; }
        .pv-pin--two { top: 70px; left: 8px; animation-delay: .7s; transform: scale(.8) rotate(-45deg); }
        .pv-pin--three { bottom: 9px; right: 8px; animation-delay: 1.3s; transform: scale(.65) rotate(-45deg); }

        /* Plagiarism detection: document scan */
        .pv-paper {
          position: relative;
          width: 190px;
          height: 218px;
          padding: 25px 22px;
          border: 1px solid rgba(255,255,255,.65);
          border-radius: 10px;
          background: linear-gradient(145deg,#f8fbff,#dceaff);
          box-shadow: 22px 25px 50px rgba(0,0,0,.28), 0 0 35px rgba(94,157,255,.16);
          transform: rotateY(-13deg) rotateX(5deg);
          animation: pv-paper-float 5.2s ease-in-out infinite;
        }
        .pv-paper-head { width: 62%; height: 7px; margin-bottom: 17px; border-radius: 5px; background: #789ac5; }
        .pv-paper-line { height: 5px; margin: 10px 0; border-radius: 5px; background: #b6c8e1; }
        .pv-paper-line:nth-child(3n) { width: 82%; }
        .pv-paper-line:nth-child(4n) { width: 68%; }
        .pv-match {
          height: 10px;
          width: 88%;
          margin: 9px 0;
          border-radius: 3px;
          background: rgba(92,153,255,.28);
          box-shadow: 0 0 12px rgba(92,153,255,.22);
        }
        .pv-match--short { width: 62%; margin-left: 12px; }
        .pv-scan {
          position: absolute;
          z-index: 2;
          left: 0; right: 0; top: 0;
          height: 3px;
          background: #72c4ff;
          box-shadow: 0 0 12px 3px rgba(83,174,255,.65);
          animation: pv-scan 3.2s ease-in-out infinite;
        }
        .pv-scan-glow {
          position: absolute;
          left: 0; right: 0; top: 0;
          height: 42px;
          background: linear-gradient(180deg,rgba(83,174,255,.18),transparent);
          animation: pv-scan 3.2s ease-in-out infinite;
        }
        .pv-score {
          position: absolute;
          right: -29px;
          bottom: 24px;
          padding: 8px 11px;
          border: 1px solid rgba(124,184,255,.55);
          border-radius: 8px;
          color: #d9edff;
          background: rgba(22,55,94,.9);
          font: 700 10px/1.2 system-ui,sans-serif;
          letter-spacing: .08em;
          box-shadow: 0 8px 25px rgba(0,0,0,.2);
          animation: pv-score 3s ease-in-out infinite;
        }

        /* TextShrink: pages condense into a summary */
        .pv-shrink-stage {
          position: relative;
          width: 245px;
          height: 210px;
          transform-style: preserve-3d;
        }
        .pv-page {
          position: absolute;
          width: 105px;
          height: 142px;
          left: 23px;
          top: 30px;
          padding: 18px 13px;
          border: 1px solid rgba(255,255,255,.7);
          border-radius: 7px;
          background: linear-gradient(145deg,#fffaff,#e7dcff);
          box-shadow: 0 15px 35px rgba(0,0,0,.2);
        }
        .pv-page--back { transform: translate(18px,9px) rotate(9deg); opacity: .55; animation: pv-page-back 4.8s ease-in-out infinite; }
        .pv-page--front { transform: rotate(-8deg); animation: pv-page-front 4.8s ease-in-out infinite; }
        .pv-page-line { height: 4px; margin: 8px 0; border-radius: 5px; background: #b7a2df; }
        .pv-page-line:nth-child(3n) { width: 72%; }
        .pv-page-line:nth-child(4n) { width: 85%; }
        .pv-transform-arrow {
          position: absolute;
          left: 133px;
          top: 88px;
          color: #d8c5ff;
          font: 26px/1 system-ui,sans-serif;
          text-shadow: 0 0 15px rgba(182,139,255,.8);
          animation: pv-arrow 1.8s ease-in-out infinite;
        }
        .pv-summary {
          position: absolute;
          right: 3px;
          top: 58px;
          width: 91px;
          height: 105px;
          padding: 13px 10px;
          border: 1px solid rgba(215,192,255,.8);
          border-radius: 10px;
          background: linear-gradient(145deg,rgba(91,62,143,.96),rgba(43,31,76,.98));
          box-shadow: 0 0 28px rgba(163,116,255,.3), 0 15px 35px rgba(0,0,0,.25);
          animation: pv-summary 4.8s ease-in-out infinite;
        }
        .pv-summary-title { display:block; width:58%; height:5px; margin-bottom:13px; border-radius:4px; background:#e5d6ff; }
        .pv-summary-line { display:block; height:4px; margin:7px 0; border-radius:4px; background:rgba(216,195,255,.65); }
        .pv-summary-line:last-child { width:65%; }
        .pv-particle {
          position:absolute; width:4px; height:4px; border-radius:50%;
          background:#d7baff; box-shadow:0 0 10px #b68cff;
          animation:pv-particle 3s ease-in-out infinite;
        }
        .pv-particle--one { left:46%; top:22%; }
        .pv-particle--two { left:62%; top:77%; animation-delay:.8s; }
        .pv-particle--three { left:17%; top:74%; animation-delay:1.4s; }

        .project-visual .visual-label { z-index: 4; }
        @keyframes pv-orbit { to { rotate: 360deg; } }
        @keyframes pv-house-float { 0%,100% { transform: translateY(4px) rotateY(-5deg); } 50% { transform: translateY(-9px) rotateY(5deg); } }
        @keyframes pv-pin { 0%,100% { filter:brightness(1); } 50% { filter:brightness(1.45); } }
        @keyframes pv-paper-float { 0%,100% { transform:translateY(4px) rotateY(-13deg) rotateX(5deg); } 50% { transform:translateY(-8px) rotateY(-7deg) rotateX(2deg); } }
        @keyframes pv-scan { 0% { transform:translateY(0); opacity:.2; } 12%,82% { opacity:1; } 100% { transform:translateY(218px); opacity:.15; } }
        @keyframes pv-score { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-6px); } }
        @keyframes pv-page-back { 0%,15%,100% { transform:translate(18px,9px) rotate(9deg); } 55%,80% { transform:translate(30px,1px) rotate(15deg) scale(.92); opacity:.25; } }
        @keyframes pv-page-front { 0%,15%,100% { transform:rotate(-8deg) scale(1); } 55%,80% { transform:translate(38px,4px) rotate(0) scale(.76); opacity:.45; } }
        @keyframes pv-arrow { 0%,100% { opacity:.35; transform:translateX(-3px); } 50% { opacity:1; transform:translateX(5px); } }
        @keyframes pv-summary { 0%,18%,100% { transform:translateX(5px) scale(.9); opacity:.55; } 55%,80% { transform:translateX(0) scale(1); opacity:1; } }
        @keyframes pv-particle { 0%,100% { transform:translate(0,0); opacity:.3; } 50% { transform:translate(9px,-13px); opacity:1; } }
        @media (prefers-reduced-motion: reduce) {
          .project-visual .pv-scene *, .project-visual .pv-scene *::before, .project-visual .pv-scene *::after { animation:none !important; }
        }
      `}</style>

      <div className="visual-orbit visual-orbit--one" />
      <div className="visual-orbit visual-orbit--two" />

      <div className="pv-scene">
        {type === "rent" ? (
          <>
            <div className="pv-house-wrap">
              <div className="pv-house-base" />
              <div className="pv-house" />
              <span className="pv-pin pv-pin--one" />
              <span className="pv-pin pv-pin--two" />
              <span className="pv-pin pv-pin--three" />
            </div>
          </>
        ) : type === "ai" ? (
          <div className="pv-paper">
            <div className="pv-scan" />
            <div className="pv-scan-glow" />
            <div className="pv-paper-head" />
            <div className="pv-paper-line" />
            <div className="pv-paper-line" />
            <div className="pv-match" />
            <div className="pv-paper-line" />
            <div className="pv-match pv-match--short" />
            <div className="pv-paper-line" />
            <div className="pv-paper-line" />
            <div className="pv-score">SIMILARITY<br />ANALYSIS</div>
          </div>
        ) : (
          <div className="pv-shrink-stage">
            <div className="pv-page pv-page--back">
              <div className="pv-page-line" /><div className="pv-page-line" />
              <div className="pv-page-line" /><div className="pv-page-line" />
              <div className="pv-page-line" /><div className="pv-page-line" />
            </div>
            <div className="pv-page pv-page--front">
              <div className="pv-page-line" /><div className="pv-page-line" />
              <div className="pv-page-line" /><div className="pv-page-line" />
              <div className="pv-page-line" /><div className="pv-page-line" />
            </div>
            <span className="pv-transform-arrow">›</span>
            <div className="pv-summary">
              <span className="pv-summary-title" />
              <span className="pv-summary-line" />
              <span className="pv-summary-line" />
              <span className="pv-summary-line" />
            </div>
            <i className="pv-particle pv-particle--one" />
            <i className="pv-particle pv-particle--two" />
            <i className="pv-particle pv-particle--three" />
          </div>
        )}
      </div>

      <span className="visual-label">
        {type === "rent"
          ? "PROPERTY INTELLIGENCE"
          : type === "ai"
            ? "LANGUAGE ANALYSIS"
            : "DOCUMENT INTELLIGENCE"}
      </span>
    </div>
  );
}

export default function MainPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  const skillsSectionRef = useRef(null);
  const heroSectionRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(
        scrollable > 0
          ? (window.scrollY / scrollable) * 100
          : 0
      );

      setShowTop(window.scrollY > 500);

      const marker = window.scrollY + window.innerHeight * 0.36;

      for (const [, id] of navItems) {
        const section = document.getElementById(id);

        if (section && marker >= section.offsetTop) {
          setActiveSection(id);
        }
      }
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // HOME HERO - CINEMATIC GSAP ENTRANCE
  useEffect(() => {
    const section = heroSectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const kicker = section.querySelector(".hero-kicker");
      const titleLines = section.querySelectorAll(".hero-title-line");
      const description = section.querySelector(".hero-description");
      const buttons = section.querySelectorAll(".hero-actions .button");
      const introItems = gsap.utils.toArray(
        ".intro-strip > span, .intro-strip > i"
      );

      const titleWords = section.querySelectorAll(".hero-word");

      gsap.set([kicker, description, ...buttons].filter(Boolean), {
        opacity: 0,
        y: 22,
      });
      gsap.set(titleWords, {
        opacity: 0,
        y: 58,
        rotateX: -42,
        filter: "blur(9px)",
        transformOrigin: "50% 100%",
      });
      const entrance = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      entrance
        .to(kicker, {
          opacity: 1,
          y: 0,
          duration: 0.7,
        }, "-=1.0")
        .to(titleWords, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 0.95,
          stagger: 0.095,
          ease: "back.out(1.25)",
        }, "-=0.25")
        .to(description, {
          opacity: 1,
          y: 0,
          duration: 0.75,
        }, "-=0.38")
        .to(buttons, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.13,
        }, "-=0.32");

      if (introItems.length) {
        gsap.fromTo(
          introItems,
          { opacity: 0.25, y: 9 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".intro-strip",
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // ABOUT SECTION - CINEMATIC EDITORIAL + 3D PARALLAX
  useEffect(() => {
    const section = document.querySelector(".about-section");
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    let removePointerListeners = () => {};

    const ctx = gsap.context(() => {
      const heading = section.querySelector(".about-photo-heading");
      const photoFrame = section.querySelector(".about-photo-frame");
      const photoCaption = section.querySelector(".about-photo-caption");
      const copyLabel = section.querySelector(".about-intro-label");
      const copyLead = section.querySelector(".about-copy .large-copy");
      const paragraphs = section.querySelectorAll(
        ".about-copy > p:not(.about-intro-label):not(.large-copy)"
      );
      const projectLink = section.querySelector(".about-copy .text-link");
      const factCards = section.querySelectorAll(".fact-card");

      gsap.set(
        [heading, photoFrame, photoCaption, copyLabel, copyLead, projectLink].filter(Boolean),
        { opacity: 0, y: 28 }
      );
      gsap.set(photoFrame, {
        rotateY: -9,
        rotateX: 4,
        scale: 0.96,
        transformPerspective: 1100,
        transformOrigin: "50% 50%",
        clipPath: "inset(8% 8% 8% 8% round 22px)",
      });
      gsap.set(paragraphs, { opacity: 0, y: 18 });
      gsap.set(factCards, {
        opacity: 0,
        y: 34,
        rotateX: 7,
        rotateY: (index) => (index === 1 ? -5 : 5),
        scale: 0.96,
        transformPerspective: 1000,
        transformOrigin: "50% 50%",
      });

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      reveal
        .to(heading, { opacity: 1, y: 0, duration: 0.7 })
        .to(photoFrame, {
          opacity: 1,
          y: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0% round 22px)",
          duration: 1.05,
        }, "-=0.35")
        .to(photoCaption, { opacity: 1, y: 0, duration: 0.55 }, "-=0.5")
        .to(copyLabel, { opacity: 1, y: 0, duration: 0.45 }, "-=0.75")
        .to(copyLead, { opacity: 1, y: 0, duration: 0.7 }, "-=0.2")
        .to(paragraphs, {
          opacity: 1,
          y: 0,
          duration: 0.58,
          stagger: 0.12,
        }, "-=0.25")
        .to(factCards, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.72,
          stagger: 0.13,
        }, "-=0.18")
        .to(projectLink, { opacity: 1, y: 0, duration: 0.45 }, "-=0.3");

      // Gentle pointer-driven 3D tilt on the portrait only.
      if (photoFrame && window.matchMedia("(pointer: fine)").matches) {
        const onMove = (event) => {
          const bounds = photoFrame.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;

          gsap.to(photoFrame, {
            rotateY: x * 7,
            rotateX: y * -6,
            duration: 0.45,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const onLeave = () => {
          gsap.to(photoFrame, {
            rotateY: 0,
            rotateX: 0,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
          });
        };

        photoFrame.addEventListener("pointermove", onMove);
        photoFrame.addEventListener("pointerleave", onLeave);

        removePointerListeners = () => {
          photoFrame.removeEventListener("pointermove", onMove);
          photoFrame.removeEventListener("pointerleave", onLeave);
        };
      }
    }, section);

    return () => {
      removePointerListeners();
      ctx.revert();
    };
  }, []);

  // SKILLS SECTION - GSAP SCROLL REVEAL
  useEffect(() => {
    const section = skillsSectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const headingItems = section.querySelectorAll(
        ".section-heading > .eyebrow, .section-heading > h2, .section-heading > p"
      );

      const cards = gsap.utils.toArray(
        ".skill-card",
        section
      );

      const note = section.querySelector(".skills-note");

      gsap.set(headingItems, {
        y: 24,
        opacity: 0,
      });

      gsap.set(cards, {
        opacity: 0,
        y: 34,
        scale: 0.96,
        rotateX: 5,
        transformPerspective: 1000,
        transformOrigin: "50% 50%",
      });

      if (note) {
        gsap.set(note, {
          y: 14,
          opacity: 0,
        });
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });

      timeline
        .to(headingItems, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
        })
        .to(
          cards,
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.78,
            stagger: 0.13,
            ease: "power3.out",
          },
          "-=0.25"
        );

      if (note) {
        timeline.to(
          note,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.35"
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // PROJECTS SECTION — CINEMATIC CARD REVEAL
  useEffect(() => {
    const section = document.querySelector(".projects-section");
    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelectorAll(
        ".section-heading > .eyebrow, .section-heading > h2, .section-heading > p"
      );
      const cards = section.querySelectorAll(".project-card");
      const footnote = section.querySelector(".project-footnote");

      gsap.set(heading, { opacity: 0, y: 24 });
      gsap.set(cards, {
        opacity: 0,
        y: 54,
        scale: 0.965,
        rotateX: 4,
        transformPerspective: 1200,
        transformOrigin: "50% 50%",
      });
      cards.forEach((card) => {
        const visual = card.querySelector(".project-visual");
        const info = card.querySelector(".project-info");
        const infoItems = info
          ? info.querySelectorAll(
              ".project-info > *"
            )
          : [];
        if (visual) gsap.set(visual, { scale: 0.94, opacity: 0.72 });
        if (infoItems.length) gsap.set(infoItems, { opacity: 0, y: 16 });
      });
      if (footnote) gsap.set(footnote, { opacity: 0, y: 14 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 74%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      timeline
        .to(heading, {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.1,
        })
        .to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.82,
          stagger: 0.18,
        }, "-=0.18");

      cards.forEach((card, index) => {
        const visual = card.querySelector(".project-visual");
        const info = card.querySelector(".project-info");
        const infoItems = info
          ? info.querySelectorAll(
              ".project-info > *"
            )
          : [];

        if (visual) {
          timeline.to(visual, {
            scale: 1,
            opacity: 1,
            duration: 0.72,
          }, index === 0 ? "-=0.55" : "-=0.58");
        }
        if (infoItems.length) {
          timeline.to(infoItems, {
            opacity: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.055,
          }, "-=0.52");
        }
      });

      if (footnote) {
        timeline.to(footnote, {
          opacity: 1,
          y: 0,
          duration: 0.45,
        }, "-=0.2");
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // JOURNEY SECTION — OPENING EDUCATION CARDS
  useEffect(() => {
    const section = document.querySelector(".journey-section");
    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelectorAll(
        ".section-heading > .eyebrow, .section-heading > h2, .section-heading > p"
      );
      const cards = section.querySelectorAll(".journey-card");
      const closingLine = section.querySelector(".journey-card-footer");

      gsap.set(heading, { opacity: 0, y: 22 });
      gsap.set(cards, {
        opacity: 0,
        y: 46,
        scale: 0.94,
        rotateX: 6,
        transformPerspective: 1100,
        transformOrigin: "50% 50%",
      });

      cards.forEach((card) => {
        const contents = card.querySelectorAll(
          ".journey-card-top, .journey-card-icon, .journey-card-kicker, h3, .journey-card-institution, .journey-card-description, .journey-card-focus, .journey-card-progress, .journey-card-score, .journey-ssc-result"
        );
        if (contents.length) gsap.set(contents, { opacity: 0, y: 14 });
      });
      if (closingLine) gsap.set(closingLine, { opacity: 0, y: 12 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      timeline
        .to(heading, {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.1,
        })
        .to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.82,
          stagger: 0.16,
        }, "-=0.16");

      cards.forEach((card, index) => {
        const contents = card.querySelectorAll(
          ".journey-card-top, .journey-card-icon, .journey-card-kicker, h3, .journey-card-institution, .journey-card-description, .journey-card-focus, .journey-card-progress, .journey-card-score, .journey-ssc-result"
        );
        if (contents.length) {
          timeline.to(contents, {
            opacity: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.045,
          }, index === 0 ? "-=0.52" : "-=0.48");
        }
      });

      if (closingLine) {
        timeline.to(closingLine, {
          opacity: 1,
          y: 0,
          duration: 0.42,
        }, "-=0.18");
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="portfolio" id="home">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="portfolio-noise" aria-hidden="true" />

      {/* NAVIGATION */}
      <header className="site-header">
        <a
          className="site-brand"
          href="#home"
          onClick={closeMenu}
          aria-label="YTK home"
        >
          <span className="brand-mark">YTK</span>
          <span className="brand-rule" />
          <span className="brand-word">PORTFOLIO</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close navigation" : "Open navigation"
          }
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={
                activeSection === id
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a
            className="nav-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {/* HOME / HERO SECTION */}
      <section className="hero-section" ref={heroSectionRef}>
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-atmosphere hero-architecture" aria-hidden="true">
          <div className="architecture-depth architecture-depth--left">
            <span className="architecture-panel architecture-panel--left-back" />
            <span className="architecture-panel architecture-panel--left-front" />
            <span className="architecture-fin architecture-fin--left" />
            <span className="architecture-light architecture-light--left" />
          </div>

          <div className="architecture-depth architecture-depth--right">
            <span className="architecture-panel architecture-panel--right-back" />
            <span className="architecture-panel architecture-panel--right-front" />
            <span className="architecture-fin architecture-fin--right" />
            <span className="architecture-light architecture-light--right" />
          </div>

          <div className="architecture-portal">
            <span className="architecture-portal-frame architecture-portal-frame--outer" />
            <span className="architecture-portal-frame architecture-portal-frame--inner" />
            <span className="architecture-portal-floor" />
          </div>

          <span className="architecture-plane architecture-plane--top" />
          <span className="architecture-plane architecture-plane--bottom" />
          <span className="architecture-dust architecture-dust--one" />
          <span className="architecture-dust architecture-dust--two" />
          <span className="architecture-dust architecture-dust--three" />
        </div>

        <div className="hero-content hero-content--centered">
          <p className="hero-kicker">
            <span className="hero-kicker-dot" />
            HELLO, I'M YARASI THEJA KUMAR
          </p>

          <h1 className="hero-title">
            <span className="hero-title-line">
              <span className="hero-word">Think</span>{" "}
              <span className="hero-word">beyond</span>{" "}
              <span className="hero-word">limits.</span>
            </span>
            <span className="hero-title-line hero-title-line--accent">
              <span className="hero-word">Create</span>{" "}
              <span className="hero-word">without</span>{" "}
              <span className="hero-word">boundaries.</span>
            </span>
          </h1>

          <p className="hero-description">
            I'm a Computer Science student focused on frontend
            development, full-stack applications and AI-powered
            ideas. I enjoy turning complex problems into clear,
            useful experiences.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a className="button button-ghost" href="#contact">
              Get in touch <ArrowRight size={16} />
            </a>
          </div>
        </div>

      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip" aria-label="Portfolio focus">
        <span>CREATIVE DEVELOPMENT</span>
        <i />
        <span>USER-CENTRED DESIGN</span>
        <i />
        <span>ARTIFICIAL INTELLIGENCE</span>
        <i />
        <span>CONTINUOUS LEARNING</span>
      </section>

      {/* ABOUT SECTION */}
      <section className="content-section about-section" id="about">
        <div className="about-layout">

          {/* ABOUT PROFILE PHOTO + HEADING */}
          <div className="about-photo-column">
            <div className="section-heading about-photo-heading">
              <h2>
                Designing Ideas.
                <br />
                <em>Building Reality.</em>
              </h2>

              <p>
                The person behind the ideas, the code and the creativity.
              </p>
            </div>

            <div className="about-photo-glow" />

            <div className="about-photo-frame">
              <img
                src={profilePhoto}
                alt="Yarasi Theja Kumar"
                className="about-photo"
              />
            </div>

            <div className="about-photo-caption">
              <h3>YARASI THEJA KUMAR</h3>
              <span>UI/UX & FULL-STACK DEVELOPER</span>
            </div>
          </div>

          {/* ABOUT CONTENT */}
          <div className="about-details">
            <div className="about-copy">
              <p className="about-intro-label">WHO I AM</p>

              <p className="large-copy">
                I'm Theja — a Computer Science Engineering student
                specialising in Artificial Intelligence at
                Parul University.
              </p>

              <p>
                I have a strong interest in frontend development,
                full-stack applications and artificial intelligence.
                I enjoy transforming ideas into functional digital
                experiences through clean design, thoughtful
                interactions and practical technology.
              </p>

              <p>
                Through my projects, I've been exploring web
                development, backend technologies, databases and
                machine learning. I believe in learning by building,
                experimenting with new technologies and continuously
                improving my skills.
              </p>

              <p>
                Beyond coding, I enjoy video editing and visual
                storytelling, which influence my creative approach
                to design and user experiences.
              </p>

              <p className="about-goal">
                My goal is to grow as a developer and build
                intelligent, user-focused digital products that
                solve real-world problems.
              </p>

              <a className="text-link" href="#projects">
                See selected projects <ArrowUpRight size={16} />
              </a>
            </div>

            {/* ABOUT HIGHLIGHTS */}
            <div className="about-facts">
              <div className="fact-card fact-card--feature">
                <span className="fact-icon">
                  <GraduationCap size={19} />
                </span>

                <span className="fact-label">EDUCATION</span>
                <strong>B.Tech · CSE (AI)</strong>
                <small>Parul University</small>
              </div>

              <div className="fact-card">
                <span className="fact-icon">
                  <Layers3 size={19} />
                </span>

                <span className="fact-label">FOCUS</span>
                <strong>Web & AI</strong>
                <small>Building useful products</small>
              </div>

              <div className="fact-card">
                <span className="fact-icon">
                  <Globe2 size={19} />
                </span>

                <span className="fact-label">APPROACH</span>
                <strong>Learn by building</strong>
                <small>Experiment · Improve · Repeat</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        className="content-section skills-section"
        id="skills"
        ref={skillsSectionRef}
      >
        <SectionHeading
          eyebrow="MY TOOLKIT"
          title={
            <>
              Skills for turning
              <br />
              <em>ideas into reality.</em>
            </>
          }
          description="From building responsive interfaces to developing intelligent applications, these are the technologies I work with."
        />

        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, skills }, index) => (
            <article className="skill-card" key={title}>
              <div className="skill-card-top">
                <span className="skill-icon">
                  <Icon size={20} />
                </span>

                <span className="skill-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{title}</h3>

              <div className="skill-tags">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="skills-note">
          <span />
          Always learning. Always building. Turning curiosity into capability.
        </p>
      </section>

      {/* PROJECTS SECTION */}
      <section className="content-section projects-section" id="projects">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title={
            <>
              Ideas into products.
              <br />
              <em>Projects into experience.</em>
            </>
          }
          description="A collection of projects where I explore full-stack development, machine learning and intelligent document processing."
        />

        <div className="projects-list">
          {projects.map((project) => (
            <article
              className={`project-card project-card--${project.accent}`}
              key={project.number}
            >
              <ProjectVisual type={project.visual} />

              <div className="project-info">
                <div className="project-overline">
                  <span>
                    {project.number} / SELECTED PROJECT
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <p className="project-type">
                  {project.category}
                </p>

                <h3>{project.name}</h3>

                <h4 className="project-subtitle">
                  {project.subtitle}
                </h4>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-highlights">
                  <span className="project-highlights-title">
                    KEY HIGHLIGHTS
                  </span>

                  <ul>
                    {project.highlights.map((item) => (
                      <li key={item}>
                        <span className="project-highlight-dot" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-stack-block">
                  <span className="project-stack-title">
                    TECHNOLOGIES
                  </span>

                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="project-card-footer">
                  <span>{project.label}</span>
                  <span className="project-footer-number">
                    PROJECT {project.number}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="project-footnote">
          Built through continuous learning, experimentation and practical development.
        </p>
      </section>

      {/* JOURNEY SECTION */}
      <section className="content-section journey-section" id="journey">
        <SectionHeading
          eyebrow="EDUCATION & GROWTH"
          title={
            <>
              My academic
              <br />
              <em>journey.</em>
            </>
          }
          description="Every stage built a stronger foundation for what comes next."
        />

        <div className="journey-layout-grid">
          {/* B.TECH — PRIMARY EDUCATION CARD */}
          <article className="journey-card journey-card--degree">
            <div className="journey-card-inner">
              <div className="journey-card-top">
                <span className="journey-card-number">01 / UNDERGRADUATE</span>
                <span className="journey-card-status">CURRENTLY PURSUING</span>
              </div>

              <span className="journey-card-icon">
                <GraduationCap size={23} />
              </span>

              <p className="journey-card-kicker">BACHELOR'S DEGREE</p>
              <h3>B.Tech — Computer Science &amp; Engineering (AI)</h3>
              <p className="journey-card-institution">Parul University</p>
              <p className="journey-card-description">
                Building a foundation in computer science while exploring
                artificial intelligence, software development and practical
                project work.
              </p>

              <div className="journey-card-focus">
                <span className="journey-card-focus-label">CURRENT LEARNING FOCUS</span>
                <div className="journey-card-focus-items">
                  <span>Artificial Intelligence</span>
                  <span>Full-Stack Development</span>
                  <span>Machine Learning</span>
                  <span>Real-World Projects</span>
                </div>
                <p>
                  Applying classroom concepts through hands-on development,
                  problem-solving and continuous technical practice.
                </p>
              </div>

              <div className="journey-card-progress">
                <div className="journey-card-progress-head">
                  <span>ACADEMIC PROGRESS</span>
                  <strong>6 / 8 SEMESTERS</strong>
                </div>
                <div className="journey-card-semesters" role="img" aria-label="6 of 8 semesters completed">
                  {Array.from({ length: 8 }, (_, index) => (
                    <span key={index} className={index < 6 ? "is-complete" : ""} />
                  ))}
                </div>
                <p>7th Semester — Exams completed · Results awaited</p>
              </div>

              <div className="journey-card-score">
                <span>CGPA</span>
                <strong>7.35 <small>/ 10</small></strong>
              </div>
            </div>
          </article>

          {/* INTERMEDIATE + SSC STACK */}
          <div className="journey-card-stack">
            <article className="journey-card journey-card--inter">
              <div className="journey-card-inner">
                <div className="journey-card-top">
                  <span className="journey-card-number">02 / INTERMEDIATE</span>
                  <span className="journey-card-status journey-card-status--done">COMPLETED</span>
                </div>

                <span className="journey-card-icon">
                  <BriefcaseBusiness size={21} />
                </span>

                <p className="journey-card-kicker">MPC · MATHEMATICS, PHYSICS &amp; CHEMISTRY</p>
                <h3>Intermediate</h3>
                <p className="journey-card-institution">Sri Chaitanya Junior College · Tirupati</p>
                <p className="journey-card-description">
                  Completed the MPC stream, developing a foundation in analytical
                  thinking and problem-solving.
                </p>

                <div className="journey-card-score journey-card-score--compact">
                  <span>FINAL RESULT</span>
                  <strong>84.3<small>%</small></strong>
                </div>
              </div>
            </article>

            <article className="journey-card journey-card--ssc">
              <div className="journey-card-inner">
                <div className="journey-card-top">
                  <span className="journey-card-number">03 / SECONDARY SCHOOL</span>
                  <span className="journey-card-status journey-card-status--done">COMPLETED</span>
                </div>

                <span className="journey-card-icon">
                  <GraduationCap size={21} />
                </span>

                <p className="journey-card-kicker">SSC · BOARD OF SECONDARY EDUCATION, ANDHRA PRADESH</p>
                <h3>Secondary School Certificate</h3>
                <p className="journey-card-institution">
                  Siddhartha Residential School · Chandragiri
                </p>
                <p className="journey-card-description">
                  SSC examination · June 2021 · First Division
                </p>

                <div className="journey-ssc-result">
                  <div>
                    <strong>590<span>/600</span></strong>
                    <small>TOTAL MARKS</small>
                  </div>
                  <div className="journey-ssc-percent">
                    <strong>98.33%</strong>
                    <small>FINAL SCORE</small>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <p className="journey-card-footer">
          Three milestones. One continuous journey of learning.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-glow" aria-hidden="true" />
        <div className="contact-grid-art contact-grid-art--left" aria-hidden="true" />
        <div className="contact-grid-art contact-grid-art--right" aria-hidden="true" />

        <div className="contact-top">
          <span className="eyebrow">
            <i /> HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Start the conversation
            <br />
            <em>and move things ahead.</em>
          </h2>

          <p>
            Have an idea, an opportunity, or a project in mind?
            Let's connect and build something meaningful together.
          </p>

          <a
            className="button button-primary contact-button"
            href="mailto:thejakumar290@gmail.com?subject=Portfolio%20Enquiry%20-%20Theja%20Kumar"
          >
            Get in touch <Mail size={17} />
          </a>
        </div>

        <div className="contact-divider" aria-hidden="true">
          <span />
        </div>

        <div className="contact-details-grid">
          <div className="contact-about">
            <div className="contact-about-kicker">
              <span aria-hidden="true" />
              <span>BUILDING WITH PURPOSE</span>
            </div>

            <h3>Let's create something useful.</h3>
            <p>
              AI &amp; Full-Stack Developer focused on building intelligent,
              user-friendly digital experiences and practical solutions.
            </p>

            <span className="contact-availability">
              <i /> OPEN TO INTERNSHIPS · COLLABORATIONS · OPPORTUNITIES
            </span>
          </div>

          <div className="contact-info">
            <span className="contact-column-label">CONTACT DETAILS</span>

            <a
              className="contact-detail-link"
              href="mailto:thejakumar290@gmail.com"
            >
              <span className="contact-detail-icon" aria-hidden="true">@</span>
              <span className="contact-detail-copy">
                <small>Email</small>
                <strong>thejakumar290@gmail.com</strong>
              </span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>

            <a className="contact-detail-link" href="tel:+919963828372">
              <span className="contact-detail-icon" aria-hidden="true">☎</span>
              <span className="contact-detail-copy">
                <small>Phone</small>
                <strong>+91 9963828372</strong>
              </span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>

            <div className="contact-detail-link contact-location">
              <span className="contact-detail-icon" aria-hidden="true">⌖</span>
              <span className="contact-detail-copy">
                <small>Location</small>
                <strong>Tirupati, Andhra Pradesh, India</strong>
              </span>
            </div>
          </div>

          <div className="contact-socials">
            <span className="contact-column-label">CONNECT WITH ME</span>
            <p>Find me online and explore my work.</p>

            <a
              className="contact-social-link"
              href="https://www.linkedin.com/in/yarasi-theja-kumar-474a62356/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-icon" aria-hidden="true">in</span>
              <span className="contact-social-copy">
                <strong>LinkedIn</strong>
                <small>Professional network</small>
              </span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>

            <a
              className="contact-social-link"
              href="https://github.com/Theja189"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-icon" aria-hidden="true">GH</span>
              <span className="contact-social-copy">
                <strong>GitHub</strong>
                <small>Projects &amp; repositories</small>
              </span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a className="site-brand" href="#home" aria-label="YTK Portfolio home">
          <span className="brand-mark">YTK</span>
          <span className="brand-rule" />
          <span className="brand-word">PORTFOLIO</span>
        </a>

        <span className="footer-copy">
          DESIGNED &amp; BUILT BY THEJA KUMAR · 2026
        </span>

        <a className="back-home" href="#home" aria-label="Back to top">
          <ChevronUp size={17} />
        </a>
      </footer>

      {showTop && (
        <button
          className="back-to-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Back to top"
        >
          <ArrowDown size={17} />
        </button>
      )}
    </main>
  );
}
