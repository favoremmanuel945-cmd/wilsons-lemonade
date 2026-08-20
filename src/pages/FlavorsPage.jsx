import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import lemonJuice from "../assets/products/wilsons-lemon.png";
import pinkLemonJuice from "../assets/products/wilsons-pink.png";

gsap.registerPlugin(ScrollTrigger);

function FlavorsPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".flavors-hero__copy",
        {
          y: 50,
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
        ".flavors-hero__product--lemon",
        {
          y: 90,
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
        ".flavors-hero__product--pink",
        {
          y: 120,
          rotate: 15,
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
        .toArray(".flavor-panel")
        .forEach((panel) => {
          gsap.fromTo(
            panel,
            {
              y: 70,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 82%",
              },
            }
          );
        });

      gsap.to(".flavor-panel__product--lemon", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: ".flavor-panel--lemon",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".flavor-panel__product--pink", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".flavor-panel--pink",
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
    <div
      ref={pageRef}
      className="flavors-page"
    >
      <section className="flavors-hero">
        <div className="flavors-hero__copy">
          <p className="flavors-hero__eyebrow">
            OUR FLAVORS
          </p>

          <h1>
            Two expressions.
            <br />
            <em>One unmistakable refreshment.</em>
          </h1>

          <p className="flavors-hero__description">
            Wilson’s keeps it focused: one bright classic and one bold pink
            twist, both made to deliver the same clean, refreshing character.
          </p>

          <div className="flavors-hero__actions">
            <a href="#lemon">
              Explore Lemon
              <span>↓</span>
            </a>

            <a href="#pink">
              Explore Pink
            </a>
          </div>
        </div>

        <div className="flavors-hero__visual">
          <div className="flavors-hero__glow" />

          <div className="flavors-hero__word">
            WILSON’S
          </div>

          <img
            src={lemonJuice}
            alt="Wilson's Old-Fashioned Lemonade"
            className="flavors-hero__product flavors-hero__product--lemon"
          />

          <img
            src={pinkLemonJuice}
            alt="Wilson's Pink Lemon Juice"
            className="flavors-hero__product flavors-hero__product--pink"
          />
        </div>
      </section>

      <section
        id="lemon"
        className="flavor-panel flavor-panel--lemon"
      >
        <div className="flavor-panel__copy">
          <p className="flavor-panel__number">
            01
          </p>

          <p className="flavor-panel__eyebrow">
            THE CLASSIC
          </p>

          <h2>
            Old-Fashioned
            <br />
            <em>Lemonade.</em>
          </h2>

          <p className="flavor-panel__description">
            Bright citrus, clean sweetness and that unmistakable fresh-lemon
            finish. The Wilson’s classic is made for the kind of refreshment
            that feels familiar from the first sip.
          </p>

          <div className="flavor-panel__notes">
            <div>
              <span>PROFILE</span>
              <strong>Bright + citrusy</strong>
            </div>

            <div>
              <span>SERVE</span>
              <strong>Ice cold</strong>
            </div>

            <div>
              <span>MOOD</span>
              <strong>Classic refreshment</strong>
            </div>
          </div>

          <Link to="/shop" className="flavor-panel__button">
            Shop Lemon
            <span>→</span>
          </Link>
        </div>

        <div className="flavor-panel__visual">
          <div className="flavor-panel__circle flavor-panel__circle--lemon" />

          <div className="flavor-panel__leaf flavor-panel__leaf--one" />
          <div className="flavor-panel__leaf flavor-panel__leaf--two" />

          <img
            src={lemonJuice}
            alt="Wilson's Old-Fashioned Lemonade"
            className="flavor-panel__product flavor-panel__product--lemon"
          />

          <div className="flavor-panel__background-word">
            LEMON
          </div>
        </div>
      </section>

      <section
        id="pink"
        className="flavor-panel flavor-panel--pink"
      >
        <div className="flavor-panel__copy">
          <p className="flavor-panel__number">
            02
          </p>

          <p className="flavor-panel__eyebrow">
            THE PINK SIDE
          </p>

          <h2>
            Pink
            <br />
            <em>Lemon Juice.</em>
          </h2>

          <p className="flavor-panel__description">
            A more playful expression of Wilson’s citrus character, with a
            softer visual mood and a bold pink identity made to stand apart.
          </p>

          <div className="flavor-panel__notes">
            <div>
              <span>PROFILE</span>
              <strong>Fresh + vibrant</strong>
            </div>

            <div>
              <span>SERVE</span>
              <strong>Extra chilled</strong>
            </div>

            <div>
              <span>MOOD</span>
              <strong>Bold refreshment</strong>
            </div>
          </div>

          <Link to="/shop" className="flavor-panel__button">
            Shop Pink
            <span>→</span>
          </Link>
        </div>

        <div className="flavor-panel__visual">
          <div className="flavor-panel__circle flavor-panel__circle--pink" />

          <div className="flavor-panel__leaf flavor-panel__leaf--three" />
          <div className="flavor-panel__leaf flavor-panel__leaf--four" />

          <img
            src={pinkLemonJuice}
            alt="Wilson's Pink Lemon Juice"
            className="flavor-panel__product flavor-panel__product--pink"
          />

          <div className="flavor-panel__background-word">
            PINK
          </div>
        </div>
      </section>

      <section className="flavors-compare">
        <p className="flavors-compare__eyebrow">
          TWO FLAVORS. ONE STANDARD.
        </p>

        <h2>
          Pick your
          <br />
          <em>Wilson’s.</em>
        </h2>

        <div className="flavors-compare__grid">
          <Link
            to="/shop"
            className="flavors-compare__card flavors-compare__card--lemon"
          >
            <span>01</span>

            <img
              src={lemonJuice}
              alt="Wilson's Old-Fashioned Lemonade"
            />

            <div>
              <h3>Lemonade</h3>
              <p>Bright. Classic. Crisp.</p>
            </div>
          </Link>

          <Link
            to="/shop"
            className="flavors-compare__card flavors-compare__card--pink"
          >
            <span>02</span>

            <img
              src={pinkLemonJuice}
              alt="Wilson's Pink Lemon Juice"
            />

            <div>
              <h3>Pink Lemon</h3>
              <p>Fresh. Vibrant. Bold.</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default FlavorsPage;