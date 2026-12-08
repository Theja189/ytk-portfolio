import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import LoaderScene from "./LoaderScene";
import "./Loader.css";

const stages = [
  {
    word: "IMAGINATION",
    caption: "Every remarkable experience begins with an idea.",
  },
  {
    word: "INNOVATION",
    caption: "Transforming bold ideas into meaningful solutions.",
  },
  {
    word: "CREATION",
    caption: "Designing and building digital experiences.",
  },
];

export default function Loader({ onComplete, duration = 1 }) {
  const root = useRef(null);
  const wordRefs = useRef([]);
  const captionRefs = useRef([]);
  const stageRefs = useRef([]);

  const nameIntro = useRef(null);
  const nameFirst = useRef(null);
  const nameLast = useRef(null);
  const subtitle = useRef(null);
  const progress = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => onComplete?.(),
      });

      gsap.set(stageRefs.current, { autoAlpha: 0 });

      gsap.set(wordRefs.current, {
        autoAlpha: 0,
      });

      gsap.set(captionRefs.current, {
        autoAlpha: 0,
      });

      gsap.set(
        [
          nameIntro.current,
          nameFirst.current,
          nameLast.current,
          subtitle.current,
        ],
        { autoAlpha: 0 }
      );

      gsap.set(progress.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      stages.forEach((stage, index) => {
        tl.set(stageRefs.current[index], {
          autoAlpha: 1,
        });

        // Same simple fade reveal style as the name.
        tl.to(wordRefs.current[index], {
          autoAlpha: 1,
          duration: 0.7 * duration,
          ease: "power2.out",
        });

        // Caption appears after the word.
        tl.to(
          captionRefs.current[index],
          {
            autoAlpha: 1,
            duration: 0.55 * duration,
            ease: "power2.out",
          },
          ">+0.2"
        );

        tl.to(
          progress.current,
          {
            scaleX: (index + 1) / 4,
            duration: 0.45 * duration,
            ease: "power2.out",
          },
          "<"
        );

        tl.to(
          stageRefs.current[index],
          {
            autoAlpha: 0,
            duration: 0.42 * duration,
            ease: "power2.inOut",
          },
          ">+0.9"
        );
      });

      tl.to(
        progress.current,
        {
          scaleX: 1,
          duration: 0.45 * duration,
        },
        "<"
      );

      // Existing name introduction animation preserved.
      tl.to(
        nameIntro.current,
        {
          autoAlpha: 1,
          duration: 0.45 * duration,
        },
        ">+0.12"
      );

      tl.to(
        nameFirst.current,
        {
          autoAlpha: 1,
          duration: 0.65 * duration,
          ease: "power2.out",
        },
        ">+0.15"
      );

      tl.to(
        nameLast.current,
        {
          autoAlpha: 1,
          duration: 0.7 * duration,
          ease: "power2.out",
        },
        "<+0.16"
      );

      tl.to(
        subtitle.current,
        {
          autoAlpha: 1,
          duration: 0.55 * duration,
        },
        ">+0.28"
      );

      tl.to({}, { duration: 0.9 });
    }, root);

    return () => ctx.revert();
  }, [duration, onComplete]);

  return (
    <main
      className="ytk-loader"
      ref={root}
      aria-label="YTK portfolio introduction"
    >
      <div className="ytk-loader__scene">
        <LoaderScene />
      </div>

      <div className="ytk-loader__vignette" />
      <div className="ytk-loader__grain" />
      <div className="ytk-loader__grid" />

      <header className="ytk-loader__header">
        <div className="ytk-loader__brand">
          <span className="ytk-loader__monogram">YTK</span>
          <span className="ytk-loader__brand-divider" />
          <span className="ytk-loader__portfolio">
            PORTFOLIO
          </span>
        </div>
      </header>

      <section
        className="ytk-loader__center"
        aria-live="polite"
      >
        {stages.map((stage, index) => (
          <div
            className="ytk-loader__stage"
            ref={(el) => (stageRefs.current[index] = el)}
            key={stage.word}
          >
            <div className="ytk-loader__word-window">
              <h1
                className="ytk-loader__word"
                ref={(el) => (wordRefs.current[index] = el)}
              >
                {stage.word}
              </h1>
            </div>

            <p
              className="ytk-loader__caption"
              ref={(el) => (captionRefs.current[index] = el)}
            >
              {stage.caption}
            </p>
          </div>
        ))}

        <div className="ytk-loader__name-block">
          <p
            className="ytk-loader__intro"
            ref={nameIntro}
          >
            INTRODUCING
          </p>

          <h1
            className="ytk-loader__name ytk-loader__name--first"
            ref={nameFirst}
          >
            YARASI
          </h1>

          <h2
            className="ytk-loader__name ytk-loader__name--last"
            ref={nameLast}
          >
            THEJA KUMAR
          </h2>

          <p
            className="ytk-loader__subtitle"
            ref={subtitle}
          >
            UI/UX DESIGNER <span>&amp;</span> FULL STACK DEVELOPER
          </p>
        </div>
      </section>

      <footer className="ytk-loader__footer">
        <span className="ytk-loader__footer-label">
          DESIGN <i>/</i> TECHNOLOGY <i>/</i> CREATIVITY
        </span>

        <span className="ytk-loader__year">2026</span>
      </footer>

      <div
        className="ytk-loader__progress"
        aria-hidden="true"
      >
        <span ref={progress} />
      </div>
    </main>
  );
}