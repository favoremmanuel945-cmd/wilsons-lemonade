import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function BrandMasthead() {
  const sectionRef = useRef(null);
  const lineOneRef = useRef(null);
  const lineTwoRef = useRef(null);
  const lineThreeRef = useRef(null);
  const citrusRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineOneRef.current,
        {
          xPercent: -8,
        },
        {
          xPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        lineTwoRef.current,
        {
          xPercent: 7,
        },
        {
          xPercent: -7,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        lineThreeRef.current,
        {
          xPercent: -5,
        },
        {
          xPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        citrusRef.current,
        {
          yPercent: 18,
          rotate: -10,
        },
        {
          yPercent: -18,
          rotate: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="brand-masthead"
    >
      <div className="brand-masthead__top">
        <span>Wilson’s Juice Company</span>
        <span>Est. 2010</span>
      </div>

      <div className="brand-masthead__words">
        <div className="brand-masthead__line">
          <span ref={lineOneRef}>CREATE</span>
        </div>

        <div className="brand-masthead__line brand-masthead__line--outline">
          <span ref={lineTwoRef}>BETTER.</span>
        </div>

        <div className="brand-masthead__line">
          <span ref={lineThreeRef}>REFRESH.</span>
        </div>
      </div>

      <div
        ref={citrusRef}
        className="brand-masthead__citrus"
      >
        <div className="brand-masthead__lemon">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="brand-masthead__leaf" />
      </div>

      <div className="brand-masthead__bottom">
        <p>
          Bold citrus. Bright ingredients.
          <br />
          A Wilson’s kind of refreshment.
        </p>

        <span className="brand-masthead__mark">
          CREATE BETTER…
        </span>
      </div>
    </section>
  );
}

export default BrandMasthead;