import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const heroStates = [
  {
    eyebrow: "WILSON’S JUICE COMPANY",
    line1: "Lemonade,",
    line2: "reimagined.",
    description: (
      <>
        Fresh citrus. Cold refreshment.
        <br />
        Made to create better.
      </>
    ),
  },

  {
    eyebrow: "FROM CITRUS TO BOTTLE",
    line1: "Crafted",
    line2: "in motion.",
    description: (
      <>
        Citrus becomes liquid.
        <br />
        Liquid becomes refreshment.
      </>
    ),
  },

  {
    eyebrow: "THE FINAL POUR",
    line1: "Cold. Crisp.",
    line2: "Wilson’s.",
    description: (
      <>
        Sealed cold.
        <br />
        Made to refresh.
      </>
    ),
    final: true,
  },
];

function CinematicHero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const progressRef = useRef(null);

  const targetTimeRef = useRef(0);
  const rafRef = useRef(null);
  const lastSeekRef = useRef(0);

  const [videoReady, setVideoReady] = useState(false);
  const [activeState, setActiveState] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const progress = progressRef.current;

    if (!section || !video || !videoReady) {
      return;
    }

    const duration = video.duration;

    if (
      !duration ||
      Number.isNaN(duration)
    ) {
      return;
    }

    video.pause();

    let disposed = false;

    /*
     * ========================================
     * SMOOTH CHROME-FRIENDLY VIDEO SCRUBBING
     * ========================================
     *
     * The optimized hero video has frequent
     * keyframes, but we also avoid bombarding
     * Chrome with seek commands.
     */

    const updateVideo = (timestamp) => {
      if (disposed) return;

      const target =
        targetTimeRef.current;

      const current =
        video.currentTime;

      const difference =
        target - current;

      /*
       * Roughly limit video seek commands
       * to ~30 per second.
       */

      const enoughTimePassed =
        timestamp -
          lastSeekRef.current >
        33;

      /*
       * Don't issue another seek while
       * Chrome is still processing one.
       */

      const canSeek =
        !video.seeking &&
        enoughTimePassed;

      if (
        canSeek &&
        Math.abs(difference) > 0.025
      ) {
        /*
         * Ease toward the target rather
         * than jumping aggressively.
         */

        let nextTime =
          current +
          difference * 0.38;

        nextTime = Math.max(
          0,
          Math.min(
            nextTime,
            duration - 0.04
          )
        );

        try {
          video.currentTime =
            nextTime;

          lastSeekRef.current =
            timestamp;
        } catch {
          /*
           * Ignore temporary seek errors.
           */
        }
      }

      rafRef.current =
        requestAnimationFrame(
          updateVideo
        );
    };

    rafRef.current =
      requestAnimationFrame(
        updateVideo
      );

    const ctx = gsap.context(() => {
      /*
       * ========================================
       * MAIN SCROLL CONTROLLER
       * ========================================
       */

      ScrollTrigger.create({
        trigger: section,

        start: "top top",

        end: "+=300%",

        pin: true,

        scrub: 0.55,

        anticipatePin: 1,

        invalidateOnRefresh: true,

        onUpdate: (self) => {
          const progressValue =
            self.progress;

          /*
           * Only update the target time.
           *
           * requestAnimationFrame handles
           * the actual video seeking.
           */

          targetTimeRef.current =
            progressValue *
            Math.max(
              duration - 0.05,
              0
            );

          /*
           * TEXT STATES
           */

          if (
            progressValue < 0.29
          ) {
            setActiveState(0);
          } else if (
            progressValue < 0.69
          ) {
            setActiveState(1);
          } else {
            setActiveState(2);
          }

          /*
           * PROGRESS LINE
           */

          if (progress) {
            gsap.set(
              progress,
              {
                scaleX:
                  progressValue,
              }
            );
          }
        },
      });

      /*
       * ========================================
       * SUBTLE DIGITAL CAMERA MOVEMENT
       * ========================================
       *
       * Kept deliberately lighter than
       * before to reduce unnecessary
       * compositor work in Chrome.
       */

      gsap.fromTo(
        video,

        {
          scale: 1.015,
          xPercent: 0,
        },

        {
          scale: 1.055,
          xPercent: 1,

          ease: "none",

          scrollTrigger: {
            trigger: section,

            start: "top top",

            end: "+=300%",

            scrub: 0.8,
          },
        }
      );
    }, section);

    return () => {
      disposed = true;

      if (rafRef.current) {
        cancelAnimationFrame(
          rafRef.current
        );
      }

      ctx.revert();
    };
  }, [videoReady]);

  const current =
    heroStates[activeState];

  return (
    <section
      ref={sectionRef}
      className="cinematic-hero"
    >
      {/* ===================================
          FULLSCREEN CINEMATIC VIDEO
      =================================== */}

      <video
        ref={videoRef}
        className="cinematic-hero__video"
        src="/videos/wilsons-hero-scroll.mp4"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controls={false}
        onLoadedMetadata={(event) => {
          const video =
            event.currentTarget;

          video.pause();

          try {
            video.currentTime =
              0.01;
          } catch {
            /*
             * Browser may delay initial seek.
             */
          }

          targetTimeRef.current =
            0.01;

          setVideoReady(true);
        }}
      />

      {/* ===================================
          READABILITY OVERLAY
      =================================== */}

      <div className="cinematic-hero__overlay" />

      {/* ===================================
          SCROLL COPY
      =================================== */}

      <div
        key={activeState}
        className="cinematic-hero__copy-panel"
      >
        <p className="cinematic-hero__eyebrow">
          {current.eyebrow}
        </p>

        <h1 className="cinematic-hero__headline">
          {current.line1}

          <br />

          <em>
            {current.line2}
          </em>
        </h1>

        <p className="cinematic-hero__description">
          {current.description}
        </p>

        {current.final && (
          <div className="cinematic-hero__actions">
            <Link to="/shop">
              Shop Wilson’s

              <span>→</span>
            </Link>

            <Link to="/flavors">
              Explore Flavors
            </Link>
          </div>
        )}
      </div>

      {/* ===================================
          SCROLL INDICATOR
      =================================== */}

      <div className="cinematic-hero__scroll">
        <span>
          {activeState === 2
            ? "DISCOVER WILSON’S"
            : "SCROLL TO EXPLORE"}
        </span>

        <div className="cinematic-hero__scroll-track">
          <span
            ref={progressRef}
          />
        </div>
      </div>
    </section>
  );
}

export default CinematicHero;