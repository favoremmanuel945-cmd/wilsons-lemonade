import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function IngredientsBento() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ingredients-editorial__card",
        {
          y: 70,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ingredients-editorial__grid",
            start: "top 82%",
          },
        }
      );

      gsap.to(".ingredients-editorial__word--left", {
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".ingredients-editorial__word--right", {
        xPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".ingredients-editorial__lemon", {
        rotate: 28,
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: ".ingredients-editorial__card--citrus",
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
      className="ingredients-editorial"
    >
      <div className="ingredients-editorial__header">
        <p className="ingredients-editorial__eyebrow">
          WHAT MAKES WILSON’S
        </p>

        <div className="ingredients-editorial__headline">
          <span className="ingredients-editorial__word ingredients-editorial__word--left">
            Simple by
          </span>

          <span className="ingredients-editorial__word ingredients-editorial__word--right">
            <em>nature.</em>
          </span>
        </div>

        <div className="ingredients-editorial__intro">
          <p>
            Wilson’s is built around refreshment that feels immediate:
            bright citrus, cold pours and a brand attitude that has stayed
            focused since 2010.
          </p>

          <span>EST. 2010</span>
        </div>
      </div>

      <div className="ingredients-editorial__grid">
        <article className="ingredients-editorial__card ingredients-editorial__card--citrus">
          <div className="ingredients-editorial__card-meta">
            <span>01</span>
            <span>BRIGHT CITRUS</span>
          </div>

          <div className="ingredients-editorial__citrus-visual">
            <div className="ingredients-editorial__lemon">
              <div className="ingredients-editorial__lemon-core" />
            </div>

            <div className="ingredients-editorial__leaf ingredients-editorial__leaf--one" />
            <div className="ingredients-editorial__leaf ingredients-editorial__leaf--two" />

            <span className="ingredients-editorial__citrus-type">
              CITRUS
            </span>
          </div>

          <div className="ingredients-editorial__card-copy">
            <p>THE FOUNDATION</p>

            <h3>
              Bright starts
              <br />
              <em>with citrus.</em>
            </h3>

            <span>
              A sharp, vibrant flavour profile built around the freshness
              people expect from Wilson’s.
            </span>
          </div>
        </article>

        <article className="ingredients-editorial__card ingredients-editorial__card--cold">
          <div className="ingredients-editorial__card-meta">
            <span>02</span>
            <span>CHILLED</span>
          </div>

          <div className="ingredients-editorial__cold-visual">
            <div className="ingredients-editorial__ice ingredients-editorial__ice--one" />
            <div className="ingredients-editorial__ice ingredients-editorial__ice--two" />
            <div className="ingredients-editorial__ice ingredients-editorial__ice--three" />

            <span>
              COLD
              <br />
              HITS
              <br />
              DIFFERENT.
            </span>
          </div>

          <div className="ingredients-editorial__card-copy">
            <p>BEST SERVED COLD</p>

            <h3>
              Crisp from
              <br />
              <em>first sip.</em>
            </h3>

            <span>
              Ice, condensation and that first cold pour are part of the
              Wilson’s experience.
            </span>
          </div>
        </article>

        <article className="ingredients-editorial__card ingredients-editorial__card--year">
          <div className="ingredients-editorial__card-meta">
            <span>03</span>
            <span>THE STORY</span>
          </div>

          <div className="ingredients-editorial__year">
            <span>20</span>
            <span>10</span>
          </div>

          <div className="ingredients-editorial__card-copy">
            <p>SINCE 2010</p>

            <h3>
              Built to
              <br />
              <em>last.</em>
            </h3>

            <span>
              More than a date. It marks the beginning of the Wilson’s
              refreshment story.
            </span>
          </div>
        </article>

        <article className="ingredients-editorial__card ingredients-editorial__card--better">
          <div className="ingredients-editorial__card-meta">
            <span>04</span>
            <span>OUR MINDSET</span>
          </div>

          <div className="ingredients-editorial__better-type">
            <span>CREATE</span>
            <strong>BETTER...</strong>
          </div>

          <div className="ingredients-editorial__card-copy ingredients-editorial__card-copy--light">
            <p>THE WILSON’S WAY</p>

            <h3>
              Never just
              <br />
              <em>another drink.</em>
            </h3>

            <span>
              A simple principle that guides how Wilson’s looks, feels and
              shows up.
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default IngredientsBento;