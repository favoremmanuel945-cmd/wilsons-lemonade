import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import lemonJuice from "../../assets/products/wilsons-lemon.png";
import pinkLemonJuice from "../../assets/products/wilsons-pink.png";

gsap.registerPlugin(ScrollTrigger);

function BrandStory() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".brand-story__copy",
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        ".brand-story__bottle--lemon",
        {
          y: 100,
          rotate: -16,
          opacity: 0,
        },
        {
          y: 0,
          rotate: -7,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".brand-story__visual",
            start: "top 82%",
          },
        }
      );

      gsap.fromTo(
        ".brand-story__bottle--pink",
        {
          y: 130,
          rotate: 18,
          opacity: 0,
        },
        {
          y: 0,
          rotate: 7,
          opacity: 1,
          duration: 1.25,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".brand-story__visual",
            start: "top 82%",
          },
        }
      );

      gsap.to(".brand-story__bottle--lemon", {
        yPercent: -9,
        rotate: -3,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".brand-story__bottle--pink", {
        yPercent: -13,
        rotate: 10,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="brand-story"
    >
      <div className="brand-story__copy">
        <p className="brand-story__eyebrow">
          BEYOND THE BOTTLE
        </p>

        <h2>
          Made simply.
          <br />
          <em>Created better.</em>
        </h2>

        <p className="brand-story__description">
          Wilson’s is built around a simple idea: refreshment should feel
          honest, vibrant and unmistakably fresh. From the citrus we celebrate
          to the bottles we serve, every detail is made to create better.
        </p>

        <div className="brand-story__actions">
          <Link to="/story">
            Our Story
            <span>→</span>
          </Link>

          <Link to="/flavors">
            Discover Wilson’s
          </Link>
        </div>
      </div>

      <div className="brand-story__visual">
        <div className="brand-story__glow" />

        <div className="brand-story__word">
          CREATE BETTER
        </div>

        <img
          src={lemonJuice}
          alt="Wilson's Old-Fashioned Lemonade"
          className="brand-story__bottle brand-story__bottle--lemon"
        />

        <img
          src={pinkLemonJuice}
          alt="Wilson's Pink Lemon Juice"
          className="brand-story__bottle brand-story__bottle--pink"
        />

        <div className="brand-story__lemon brand-story__lemon--one" />
        <div className="brand-story__lemon brand-story__lemon--two" />

        <div className="brand-story__leaf brand-story__leaf--one" />
        <div className="brand-story__leaf brand-story__leaf--two" />
      </div>
    </section>
  );
}

export default BrandStory;