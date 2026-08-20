import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import lemonJuice from "../assets/products/wilsons-lemon.png";
import pinkLemonJuice from "../assets/products/wilsons-pink.png";

gsap.registerPlugin(ScrollTrigger);

function ContactPage() {
  const pageRef = useRef(null);

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-hero__copy",
        {
          opacity: 0,
          y: 55,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".contact-hero__product--lemon",
        {
          opacity: 0,
          y: 100,
          rotate: -12,
        },
        {
          opacity: 1,
          y: 0,
          rotate: -5,
          duration: 1.15,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".contact-hero__product--pink",
        {
          opacity: 0,
          y: 130,
          rotate: 15,
        },
        {
          opacity: 1,
          y: 0,
          rotate: 7,
          duration: 1.2,
          delay: 0.08,
          ease: "power3.out",
        }
      );

      gsap.utils
        .toArray(".contact-page__reveal")
        .forEach((element) => {
          gsap.fromTo(
            element,
            {
              opacity: 0,
              y: 60,
            },
            {
              opacity: 1,
              y: 0,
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
        .toArray(".contact-option__visual")
        .forEach((visual, index) => {
          gsap.fromTo(
            visual,
            {
              scale: 0.88,
              y: 30,
              rotate:
                index === 1
                  ? 3
                  : -3,
            },
            {
              scale: 1,
              y: 0,
              rotate: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: visual,
                start: "top 88%",
              },
            }
          );
        });

      gsap.to(".contact-hero__product--lemon", {
        yPercent: -7,
        rotate: -2,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".contact-hero__product--pink", {
        yPercent: -10,
        rotate: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, page);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } =
      event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main
      ref={pageRef}
      className="contact-page"
    >
      {/* =========================
          HERO
      ========================= */}

      <section className="contact-hero">
        <div className="contact-hero__copy">
          <p className="contact-page__eyebrow">
            FIND US
          </p>

          <h1>
            Let’s stay
            <br />
            <em>connected.</em>
          </h1>

          <p className="contact-hero__description">
            Looking for Wilson’s,
            interested in stocking the
            brand, or simply want to say
            hello? You’re in the right
            place.
          </p>

          <div className="contact-hero__actions">
            <a href="#contact-form">
              Get in touch
              <span>↓</span>
            </a>

            <Link to="/shop">
              Shop Wilson’s
            </Link>
          </div>
        </div>

        <div className="contact-hero__visual">
          <div className="contact-hero__glow" />

          <div className="contact-hero__word">
            HELLO
          </div>

          <img
            src={lemonJuice}
            alt="Wilson's Old-Fashioned Lemonade"
            className="contact-hero__product contact-hero__product--lemon"
          />

          <img
            src={pinkLemonJuice}
            alt="Wilson's Pink Lemon Juice"
            className="contact-hero__product contact-hero__product--pink"
          />
        </div>
      </section>

      {/* =========================
          CONTACT OPTIONS
      ========================= */}

      <section className="contact-options">
        <div className="contact-options__heading contact-page__reveal">
          <p className="contact-page__eyebrow">
            TALK TO WILSON’S
          </p>

          <h2>
            Whatever brings
            <br />
            <em>you here.</em>
          </h2>
        </div>

        <div className="contact-options__grid">

          {/* SAY HELLO */}

          <article className="contact-option contact-option--hello contact-page__reveal">
            <div className="contact-option__top">
              <span>01</span>
              <small>GENERAL</small>
            </div>

            <div className="contact-option__visual contact-option__visual--hello">
              <div className="contact-option__visual-word">
                HELLO
              </div>

              <div className="contact-option__message-card">
                <svg
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <path
                    d="M10 17h44v30H10V17Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  <path
                    d="m11 19 21 17 21-17"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>

                <span>
                  SAY HELLO
                </span>
              </div>

              <div className="contact-option__citrus contact-option__citrus--hello">
                <div />
              </div>

              <div className="contact-option__mini-leaf" />
            </div>

            <div className="contact-option__copy">
              <h3>
                Say hello.
              </h3>

              <p>
                Questions about Wilson’s,
                our products or the brand?
                Send us a message.
              </p>

              <a href="#contact-form">
                Contact us
                <span>→</span>
              </a>
            </div>
          </article>

          {/* STOCK WILSON'S */}

          <article className="contact-option contact-option--stock contact-page__reveal">
            <div className="contact-option__top">
              <span>02</span>
              <small>STOCKISTS</small>
            </div>

            <div className="contact-option__visual contact-option__visual--stock">
              <div className="contact-option__visual-word">
                STOCK
              </div>

              <div className="contact-option__store">
                <div className="contact-option__store-roof">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="contact-option__store-body">
                  <div className="contact-option__store-window" />

                  <div className="contact-option__store-door" />
                </div>
              </div>

              <img
                src={lemonJuice}
                alt=""
                aria-hidden="true"
                className="contact-option__stock-product contact-option__stock-product--lemon"
              />

              <img
                src={pinkLemonJuice}
                alt=""
                aria-hidden="true"
                className="contact-option__stock-product contact-option__stock-product--pink"
              />
            </div>

            <div className="contact-option__copy">
              <h3>
                Stock Wilson’s.
              </h3>

              <p>
                Interested in carrying
                Wilson’s in your store,
                restaurant or business?
                We’d love to hear from you.
              </p>

              <a href="#contact-form">
                Business enquiry
                <span>→</span>
              </a>
            </div>
          </article>

          {/* SHOP */}

          <article className="contact-option contact-option--shop contact-page__reveal">
            <div className="contact-option__top">
              <span>03</span>
              <small>ORDERS</small>
            </div>

            <div className="contact-option__visual contact-option__visual--shop">
              <div className="contact-option__visual-word">
                REFRESH
              </div>

              <div className="contact-option__shopping-bag">
                <div className="contact-option__bag-handle" />

                <span>
                  W
                </span>
              </div>

              <img
                src={lemonJuice}
                alt=""
                aria-hidden="true"
                className="contact-option__shop-product"
              />

              <div className="contact-option__shop-orb contact-option__shop-orb--one" />

              <div className="contact-option__shop-orb contact-option__shop-orb--two" />
            </div>

            <div className="contact-option__copy">
              <h3>
                Ready to refresh?
              </h3>

              <p>
                Browse the Wilson’s
                collection and choose the
                bottle that fits your mood.
              </p>

              <Link to="/shop">
                Visit shop
                <span>→</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* =========================
          FORM
      ========================= */}

      <section
        id="contact-form"
        className="contact-form-section"
      >
        <div className="contact-form-section__intro contact-page__reveal">
          <p className="contact-page__eyebrow">
            SEND A MESSAGE
          </p>

          <h2>
            We’d love
            <br />
            <em>to hear from you.</em>
          </h2>

          <p>
            Complete the form and tell us
            what you need. The production
            version can later connect
            directly to Wilson’s official
            inbox.
          </p>
        </div>

        <form
          className="contact-form contact-page__reveal"
          onSubmit={handleSubmit}
        >
          <div className="contact-form__row">
            <label>
              <span>YOUR NAME</span>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              <span>
                EMAIL ADDRESS
              </span>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>

          <label>
            <span>
              WHAT’S THIS ABOUT?
            </span>

            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="">
                Select a topic
              </option>

              <option value="general">
                General enquiry
              </option>

              <option value="stockist">
                Stockist / business enquiry
              </option>

              <option value="order">
                Order support
              </option>

              <option value="other">
                Something else
              </option>
            </select>
          </label>

          <label>
            <span>
              YOUR MESSAGE
            </span>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us how we can help..."
              rows="7"
              required
            />
          </label>

          <div className="contact-form__bottom">
            <button type="submit">
              Send message
              <span>→</span>
            </button>

            {submitted && (
              <p className="contact-form__success">
                Message captured. The
                production version will
                connect this form to the
                Wilson’s inbox.
              </p>
            )}
          </div>
        </form>
      </section>

      {/* =========================
          FIND WILSON'S
      ========================= */}

      <section className="contact-find">
        <div className="contact-find__copy contact-page__reveal">
          <p className="contact-page__eyebrow">
            FIND WILSON’S
          </p>

          <h2>
            Closer than
            <br />
            <em>your next sip.</em>
          </h2>

          <p>
            Store and stockist locations
            can be added once the official
            Wilson’s retail list is ready.
          </p>
        </div>

        <div className="contact-find__visual contact-page__reveal">
          <div className="contact-find__circle">
            <span>W</span>
          </div>

          <div className="contact-find__ring contact-find__ring--one" />

          <div className="contact-find__ring contact-find__ring--two" />

          <span className="contact-find__label contact-find__label--one">
            LEMON
          </span>

          <span className="contact-find__label contact-find__label--two">
            PINK
          </span>

          <span className="contact-find__label contact-find__label--three">
            REFRESH
          </span>
        </div>
      </section>

      {/* =========================
          FINAL CTA
      ========================= */}

      <section className="contact-cta">
        <div className="contact-cta__content contact-page__reveal">
          <p className="contact-page__eyebrow">
            KEEP EXPLORING
          </p>

          <h2>
            Found us.
            <br />
            <em>
              Now find your flavor.
            </em>
          </h2>

          <div className="contact-cta__actions">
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

export default ContactPage;