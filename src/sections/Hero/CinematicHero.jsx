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
  const [isMobile, setIsMobile] = useState(false);

  /*
   * ========================================
   * DETECT MOBILE / TOUCH DEVICES
   * ========================================
   */

  useEffect(() => {
    const query = window.matchMedia(
      "(max-width: 680px), (pointer: coarse)"
    );

    const updateDeviceMode = () => {
      setIsMobile(query.matches);
    };

    updateDeviceMode();

    query.addEventListener?.(
      "change",
      updateDeviceMode
    );

    return () => {
      query.removeEventListener?.(
        "change",
        updateDeviceMode
      );
    };
  }, []);

  /*
   * ========================================
   * MOBILE VIDEO
   * ========================================
   *
   * On mobile we do NOT scrub currentTime.
   * The video simply plays naturally.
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

    const attemptPlay = async () => {
      try {
        await video.play();
      } catch {
        /*
         * Some browsers may initially block
         * play until enough data is ready.
         */
      }
    };

    attemptPlay();

    const handleTimeUpdate = () => {
      if (!video.duration) return;

      const progress =
        video.currentTime /
        video.duration;

      if (progress < 0.34) {
        setActiveState(0);
      } else if (progress < 0.7) {
        setActiveState(1);
      } else {
        setActiveState(2);
      }

      if (progressRef.current) {
        gsap.set(
          progressRef.current,
          {
            scaleX: progress,
          }
        );
      }
    };

    video.addEventListener(
      "timeupdate",
      handleTimeUpdate
    );

    return () => {
      video.removeEventListener(
        "timeupdate",
        handleTimeUpdate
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
        33;

      const canSeek =
        !video.seeking &&
        enoughTimePassed;

      if (
        canSeek &&
        Math.abs(difference) > 0.025
      ) {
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
           * Ignore temporary browser
           * seeking errors.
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

          targetTimeRef.current =
            progressValue *
            Math.max(
              duration - 0.05,
              0
            );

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
          ? "cinematic-hero--mobile"
          : "cinematic-hero--desktop"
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
              /*
               * Browser may delay
               * the first seek.
               */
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
          {isMobile
            ? "WILSON’S IN MOTION"
            : activeState === 2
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