import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import lemonJuice from "../assets/products/wilsons-lemon.png";
import pinkLemonJuice from "../assets/products/wilsons-pink.png";

gsap.registerPlugin(ScrollTrigger);

function StoryPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".story-page__hero-copy",
        {
          y: 55,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".story-page__hero-product--lemon",
        {
          y: 100,
          rotate: -12,
          opacity: 0,
        },
        {
          y: 0,
          rotate: -5,
          opacity: 1,
          duration: 1.15,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".story-page__hero-product--pink",
        {
          y: 130,
          rotate: 14,
          opacity: 0,
        },
        {
          y: 0,
          rotate: 7,
          opacity: 1,
          duration: 1.2,
          delay: 0.08,
          ease: "power3.out",
        }
      );

      gsap.utils
        .toArray(".story-page__reveal")
        .forEach((element) => {
          gsap.fromTo(
            element,
            {
              y: 65,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 84%",
              },
            }
          );
        });

      gsap.utils
        .toArray(".story-card-visual")
        .forEach((visual) => {
          gsap.fromTo(
            visual,
            {
              scale: 0.88,
              y: 25,
            },
            {
              scale: 1,
              y: 0,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: visual,
                start: "top 88%",
              },
            }
          );
        });

      gsap.to(".story-page__year", {
        xPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-page__origin",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".story-page__bottle--lemon", {
        yPercent: -8,
        rotate: -2,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-page__products",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".story-page__bottle--pink", {
        yPercent: -11,
        rotate: 9,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-page__products",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, page);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <main
      ref={pageRef}
      className="story-page"
    >
      {/* HERO */}

      <section className="story-page__hero">
        <div className="story-page__hero-copy">
          <p className="story-page__eyebrow">
            OUR STORY
          </p>

          <h1>
            Made simply.
            <br />
            <em>Created better.</em>
          </h1>

          <p className="story-page__hero-description">
            Wilson’s is built around a simple belief:
            refreshment should feel honest, vibrant and unmistakably fresh.
          </p>

          <div className="story-page__hero-actions">
            <a href="#origin">
              Discover the story
              <span>↓</span>
            </a>

            <Link to="/flavors">
              Explore Flavors
            </Link>
          </div>
        </div>

        <div className="story-page__hero-visual">
          <div className="story-page__hero-glow" />

          <div className="story-page__hero-word">
            CREATE BETTER
          </div>

          <img
            src={lemonJuice}
            alt="Wilson's Old-Fashioned Lemonade"
            className="story-page__hero-product story-page__hero-product--lemon"
          />

          <img
            src={pinkLemonJuice}
            alt="Wilson's Pink Lemon Juice"
            className="story-page__hero-product story-page__hero-product--pink"
          />
        </div>
      </section>

      {/* ORIGIN */}

      <section
        id="origin"
        className="story-page__origin"
      >
        <div className="story-page__year-wrap">
          <span className="story-page__year">
            2010
          </span>
        </div>

        <div className="story-page__origin-grid">
          <div className="story-page__reveal">
            <p className="story-page__eyebrow">
              WHERE IT BEGAN
            </p>

            <h2>
              A simple idea,
              <br />
              <em>made to last.</em>
            </h2>
          </div>

          <div className="story-page__origin-copy story-page__reveal">
            <p>
              Wilson’s began with a focused idea: make refreshment feel bright,
              familiar and full of character. The brand grew around citrus,
              chilled pours and a simple standard for how a drink should feel.
            </p>

            <p>
              Since 2010, that idea has remained consistent — keep the product
              focused, keep the experience fresh and keep creating better.
            </p>
          </div>
        </div>
      </section>

      {/* JOURNEY */}

      <section className="story-page__timeline">
        <div className="story-page__timeline-header story-page__reveal">
          <p className="story-page__eyebrow">
            THE WILSON’S JOURNEY
          </p>

          <h2>
            From a bottle
            <br />
            <em>to a brand world.</em>
          </h2>
        </div>

        <div className="story-page__timeline-grid">

          {/* 01 — BEGINNING */}

          <article className="story-page__timeline-card story-page__timeline-card--origin story-page__reveal">
            <div className="story-card__meta">
              <span>01</span>
              <small>2010</small>
            </div>

            <div className="story-card-visual story-card-visual--origin">
              <div className="story-origin__word">
                BEGIN
              </div>

              <div className="story-origin__sun">
                <div className="story-origin__fruit">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="story-origin__leaf story-origin__leaf--one" />
              <div className="story-origin__leaf story-origin__leaf--two" />

              <span className="story-origin__year">
                ’10
              </span>
            </div>

            <div className="story-card__copy">
              <h3>The beginning</h3>

              <p>
                A citrus-led refreshment brand takes shape with a clear focus on
                simplicity, freshness and character.
              </p>
            </div>
          </article>

          {/* 02 — GROWTH */}

          <article className="story-page__timeline-card story-page__timeline-card--growth story-page__reveal">
            <div className="story-card__meta">
              <span>02</span>
              <small>GROWTH</small>
            </div>

            <div className="story-card-visual story-card-visual--growth">
              <div className="story-growth__word">
                WILSON’S
              </div>

              <div className="story-growth__ring story-growth__ring--one" />
              <div className="story-growth__ring story-growth__ring--two" />

              <img
                src={lemonJuice}
                alt=""
                aria-hidden="true"
                className="story-growth__bottle story-growth__bottle--lemon"
              />

              <img
                src={pinkLemonJuice}
                alt=""
                aria-hidden="true"
                className="story-growth__bottle story-growth__bottle--pink"
              />

              <div className="story-growth__badge">
                <span>W</span>
              </div>
            </div>

            <div className="story-card__copy">
              <h3>
                A recognizable identity
              </h3>

              <p>
                Wilson’s develops a visual language built around bright color,
                freshness and an unmistakably energetic product experience.
              </p>
            </div>
          </article>

          {/* 03 — DIGITAL */}

          <article className="story-page__timeline-card story-page__timeline-card--digital story-page__reveal">
            <div className="story-card__meta">
              <span>03</span>
              <small>NOW</small>
            </div>

            <div className="story-card-visual story-card-visual--digital">
              <div className="story-digital__word">
                NOW
              </div>

              <div className="story-digital__browser">
                <div className="story-digital__browser-top">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="story-digital__browser-screen">
                  <div className="story-digital__screen-copy">
                    <small>WILSON’S</small>
                    <strong>
                      CREATE
                      <br />
                      BETTER.
                    </strong>
                  </div>

                  <img
                    src={lemonJuice}
                    alt=""
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="story-digital__cursor">
                ↗
              </div>
            </div>

            <div className="story-card__copy">
              <h3>
                A new digital chapter
              </h3>

              <p>
                The Wilson’s experience expands beyond the bottle into a more
                cinematic, interactive and premium digital world.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* PHILOSOPHY */}

      <section className="story-page__philosophy">
        <div className="story-page__philosophy-copy story-page__reveal">
          <p className="story-page__eyebrow">
            THE WILSON’S WAY
          </p>

          <h2>
            Fresh by nature.
            <br />
            <em>Better by choice.</em>
          </h2>

          <p>
            We believe the strongest brands do not need to overcomplicate
            themselves. They know what they stand for and express it clearly.
            Wilson’s is built around that same clarity.
          </p>
        </div>

        <div className="story-page__philosophy-grid">

          {/* FRESH */}

          <article className="story-page__philosophy-card story-page__philosophy-card--fresh story-page__reveal">
            <div className="story-card__meta">
              <span>01</span>
              <small>FRESHNESS</small>
            </div>

            <div className="story-card-visual story-card-visual--fresh">
              <div className="story-fresh__word">
                FRESH
              </div>

              <div className="story-fresh__slice">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="story-fresh__drop story-fresh__drop--one" />
              <div className="story-fresh__drop story-fresh__drop--two" />

              <div className="story-fresh__leaf" />
            </div>

            <div className="story-card__copy">
              <h3>Keep it fresh.</h3>

              <p>
                Bright citrus, chilled serving and a clean visual identity remain
                central to the experience.
              </p>
            </div>
          </article>

          {/* FOCUSED */}

          <article className="story-page__philosophy-card story-page__philosophy-card--focused story-page__reveal">
            <div className="story-card__meta">
              <span>02</span>
              <small>TWO FLAVORS</small>
            </div>

            <div className="story-card-visual story-card-visual--focused">
              <div className="story-focused__word">
                TWO
              </div>

              <div className="story-focused__circle story-focused__circle--lemon">
                <span>
                  LEMON
                </span>
              </div>

              <div className="story-focused__circle story-focused__circle--pink">
                <span>
                  PINK
                </span>
              </div>

              <div className="story-focused__plus">
                +
              </div>
            </div>

            <div className="story-card__copy">
              <h3>Keep it focused.</h3>

              <p>
                A concentrated two-flavor collection means each product can have
                a clear identity of its own.
              </p>
            </div>
          </article>

          {/* CREATE BETTER */}

          <article className="story-page__philosophy-card story-page__philosophy-card--better story-page__reveal">
            <div className="story-card__meta">
              <span>03</span>
              <small>THE STANDARD</small>
            </div>

            <div className="story-card-visual story-card-visual--better">
              <div className="story-better__word">
                BETTER
              </div>

              <div className="story-better__mark">
                W
              </div>

              <div className="story-better__arrow">
                <span />
              </div>

              <div className="story-better__orb story-better__orb--one" />
              <div className="story-better__orb story-better__orb--two" />
            </div>

            <div className="story-card__copy">
              <h3>Create better.</h3>

              <p>
                The principle is simple: every detail should move the experience
                forward rather than merely add more.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="story-page__products">
        <div className="story-page__products-copy story-page__reveal">
          <p className="story-page__eyebrow">
            THE COLLECTION
          </p>

          <h2>
            Two flavors.
            <br />
            <em>One story.</em>
          </h2>

          <p>
            Lemon Juice and Pink Lemon Juice express the two sides of Wilson’s:
            classic citrus refreshment and a brighter, more playful variation.
          </p>

          <Link
            to="/flavors"
            className="story-page__products-link"
          >
            Explore the flavors
            <span>→</span>
          </Link>
        </div>

        <div className="story-page__products-visual">
          <div className="story-page__products-glow" />

          <img
            src={lemonJuice}
            alt="Wilson's Old-Fashioned Lemonade"
            className="story-page__bottle story-page__bottle--lemon"
          />

          <img
            src={pinkLemonJuice}
            alt="Wilson's Pink Lemon Juice"
            className="story-page__bottle story-page__bottle--pink"
          />
        </div>
      </section>

      {/* CTA */}

      <section className="story-page__cta">
        <div className="story-page__cta-content story-page__reveal">
          <p className="story-page__eyebrow">
            KEEP EXPLORING
          </p>

          <h2>
            The story continues
            <br />
            <em>with every sip.</em>
          </h2>

          <div className="story-page__cta-actions">
            <Link to="/flavors">
              Explore Flavors
              <span>→</span>
            </Link>

            <Link to="/shop">
              Shop Wilson’s
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default StoryPage;