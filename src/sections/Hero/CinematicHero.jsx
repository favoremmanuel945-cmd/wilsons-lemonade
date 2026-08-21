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

  const [isMobile, setIsMobile] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [activeState, setActiveState] = useState(0);

  useEffect(() => {
    const query = window.matchMedia(
      "(max-width: 680px), (pointer: coarse)"
    );

    const updateMode = () => {
      setIsMobile(query.matches);
    };

    updateMode();

    query.addEventListener?.(
      "change",
      updateMode
    );

    return () => {
      query.removeEventListener?.(
        "change",
        updateMode
      );
    };
  }, []);

  /*
   * ========================================
   * MOBILE VIDEO PLAYBACK + TEXT TIMING
   * ========================================
   */

  useEffect(() => {
    const video = videoRef.current;

    if (
      !video ||
      !videoReady ||
      !isMobile
    ) {
      return;
    }

    video.muted = true;
    video.loop = true;

    const updateMobileText = () => {
      if (
        !video.duration ||
        Number.isNaN(video.duration)
      ) {
        return;
      }

      const progress =
        video.currentTime /
        video.duration;

      if (progress < 0.33) {
        setActiveState(0);
      } else if (progress < 0.7) {
        setActiveState(1);
      } else {
        setActiveState(2);
      }
    };

    const attemptPlay = async () => {
      try {
        await video.play();
      } catch {
        // Some browsers may delay autoplay.
      }
    };

    video.addEventListener(
      "timeupdate",
      updateMobileText
    );

    video.addEventListener(
      "loadeddata",
      updateMobileText
    );

    video.addEventListener(
      "seeked",
      updateMobileText
    );

    attemptPlay();

    return () => {
      video.removeEventListener(
        "timeupdate",
        updateMobileText
      );

      video.removeEventListener(
        "loadeddata",
        updateMobileText
      );

      video.removeEventListener(
        "seeked",
        updateMobileText
      );

      video.pause();
    };
  }, [
    isMobile,
    videoReady,
  ]);

  /*
   * ========================================
   * DESKTOP SCROLL SCRUB
   * ========================================
   */

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const progress = progressRef.current;

    if (
      !section ||
      !video ||
      !videoReady ||
      isMobile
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

    let disposed = false;

    const updateVideo = (timestamp) => {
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
          // Ignore temporary seek errors.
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
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        invalidateOnRefresh: true,

        onUpdate: (self) => {
          const p =
            self.progress;

          targetTimeRef.current =
            p *
            Math.max(
              duration - 0.05,
              0
            );

          if (p < 0.29) {
            setActiveState(0);
          } else if (p < 0.69) {
            setActiveState(1);
          } else {
            setActiveState(2);
          }

          if (progress) {
            gsap.set(
              progress,
              {
                scaleX: p,
              }
            );
          }
        },
      });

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
  }, [
    videoReady,
    isMobile,
  ]);

  const current =
    heroStates[activeState];

  return (
    <section
      ref={sectionRef}
      className={`cinematic-hero ${
        isMobile
          ? "cinematic-hero--mobile-video"
          : "cinematic-hero--desktop-video"
      }`}
    >
      <video
        ref={videoRef}
        className="cinematic-hero__video"
        src="/videos/wilsons-hero-scroll.mp4"
        muted
        playsInline
        autoPlay={isMobile}
        loop={isMobile}
        preload="auto"
        disablePictureInPicture
        controls={false}
        onLoadedMetadata={(event) => {
          const video =
            event.currentTarget;

          video.muted = true;

          if (!isMobile) {
            video.pause();

            try {
              video.currentTime =
                0.01;
            } catch {
              // Initial seek may briefly fail.
            }

            targetTimeRef.current =
              0.01;
          }

          setVideoReady(true);
        }}
        onCanPlay={(event) => {
          if (isMobile) {
            event.currentTarget
              .play()
              .catch(() => {});
          }
        }}
      />

      <div className="cinematic-hero__overlay" />

      <div
        key={activeState}
        className="cinematic-hero__copy-panel cinematic-hero__copy-panel--transition"
      >
        <p className="cinematic-hero__eyebrow">
          {current.eyebrow}
        </p>

        <h1 className="cinematic-hero__headline">
          {current.line1}
          <br />
          <em>{current.line2}</em>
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

      {!isMobile && (
        <div className="cinematic-hero__scroll">
          <span>
            {activeState === 2
              ? "DISCOVER WILSON’S"
              : "SCROLL TO EXPLORE"}
          </span>

          <div className="cinematic-hero__scroll-track">
            <span ref={progressRef} />
          </div>
        </div>
      )}
    </section>
  );
}

export default CinematicHero;