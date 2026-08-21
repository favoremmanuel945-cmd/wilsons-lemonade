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
  const primedRef = useRef(false);

  const [videoReady, setVideoReady] = useState(false);
  const [activeState, setActiveState] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const progressLine = progressRef.current;

    if (
      !section ||
      !video ||
      !videoReady
    ) {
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

    const mobileQuery =
      window.matchMedia(
        "(max-width: 680px), (pointer: coarse)"
      );

    const isMobile =
      mobileQuery.matches;

    let disposed = false;

    /*
     * ========================================
     * MOBILE VIDEO PRIMING
     * ========================================
     *
     * iOS/Safari may refuse smooth seeking
     * until the media element has been touched
     * by a user gesture.
     *
     * First touch briefly starts playback,
     * immediately pauses it, and leaves the
     * video available for scroll seeking.
     */

    const primeVideo = () => {
      if (
        !isMobile ||
        primedRef.current
      ) {
        return;
      }

      primedRef.current = true;

      video.muted = true;

      const playPromise =
        video.play();

      if (
        playPromise &&
        typeof playPromise.then ===
          "function"
      ) {
        playPromise
          .then(() => {
            video.pause();
          })
          .catch(() => {
            /*
             * Even if play is rejected,
             * scrolling can still attempt
             * frame seeking.
             */
          });
      }
    };

    if (isMobile) {
      window.addEventListener(
        "touchstart",
        primeVideo,
        {
          passive: true,
          once: true,
        }
      );

      window.addEventListener(
        "pointerdown",
        primeVideo,
        {
          passive: true,
          once: true,
        }
      );
    }

    /*
     * ========================================
     * DESKTOP SCRUB ENGINE
     * ========================================
     */

    const updateDesktopVideo = (
      timestamp
    ) => {
      if (disposed) return;

      const target =
        targetTimeRef.current;

      const current =
        video.currentTime;

      const difference =
        target - current;

      const enoughTimePassed =
        timestamp -
          lastSeekRef.current >
        38;

      if (
        !video.seeking &&
        enoughTimePassed &&
        Math.abs(difference) >
          0.025
      ) {
        let nextTime =
          current +
          difference * 0.42;

        nextTime =
          Math.max(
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
             Ignore temporary seek errors.
          */
        }
      }

      rafRef.current =
        requestAnimationFrame(
          updateDesktopVideo
        );
    };

    /*
     * Desktop gets interpolation.
     * Mobile uses direct ScrollTrigger
     * seeking below instead.
     */

    if (!isMobile) {
      rafRef.current =
        requestAnimationFrame(
          updateDesktopVideo
        );
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,

        start: "top top",

        /*
         * Desktop gets the long cinematic
         * sequence.
         *
         * Mobile is shorter so users don't
         * have to scroll through three full
         * viewport lengths.
         */
        end: isMobile
          ? "+=190%"
          : "+=300%",

        pin: true,

        scrub: isMobile
          ? 0.35
          : 0.55,

        anticipatePin: 1,

        invalidateOnRefresh: true,

        onUpdate: (self) => {
          const p =
            self.progress;

          const target =
            p *
            Math.max(
              duration - 0.05,
              0
            );

          /*
           * DESKTOP
           *
           * Store target. RAF handles
           * the actual seek.
           */

          if (!isMobile) {
            targetTimeRef.current =
              target;
          }

          /*
           * MOBILE
           *
           * Since the optimized video has
           * frequent keyframes, seek directly
           * but only when the requested frame
           * differs enough from the current.
           */

          if (
            isMobile &&
            !video.seeking &&
            Math.abs(
              video.currentTime -
                target
            ) > 0.075
          ) {
            try {
              video.currentTime =
                target;
            } catch {
              /*
               Ignore temporary mobile seek
               failures.
              */
            }
          }

          /*
           * COPY STATES
           */

          if (p < 0.3) {
            setActiveState(0);
          } else if (p < 0.68) {
            setActiveState(1);
          } else {
            setActiveState(2);
          }

          /*
           * PROGRESS
           */

          if (progressLine) {
            gsap.set(
              progressLine,
              {
                scaleX: p,
              }
            );
          }
        },
      });

      /*
       * Desktop-only digital camera motion.
       *
       * Don't transform the video on mobile.
       * It saves GPU work and prevents Safari
       * compositing glitches.
       */

      if (!isMobile) {
        gsap.fromTo(
          video,
          {
            scale: 1.015,
            xPercent: 0,
          },
          {
            scale: 1.05,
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
      }
    }, section);

    ScrollTrigger.refresh();

    return () => {
      disposed = true;

      if (rafRef.current) {
        cancelAnimationFrame(
          rafRef.current
        );
      }

      window.removeEventListener(
        "touchstart",
        primeVideo
      );

      window.removeEventListener(
        "pointerdown",
        primeVideo
      );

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

          video.muted = true;
          video.pause();

          /*
           * Move off exact zero because some
           * mobile browsers don't paint frame
           * zero reliably while paused.
           */

          try {
            video.currentTime =
              0.01;
          } catch {
            /*
               Initial seeking may briefly fail.
            */
          }

          targetTimeRef.current =
            0.01;

          setVideoReady(true);
        }}
      />

      <div className="cinematic-hero__overlay" />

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