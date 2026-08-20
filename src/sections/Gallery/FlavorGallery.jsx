import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import lemonJuice from "../../assets/products/lemon-juice.png";
import pinkLemonJuice from "../../assets/products/pink-lemon-juice.png";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "01",
    name: "Lemon Juice",
    tone: "lemon",
    image: lemonJuice,
    tagline: "Bright. Crisp. Classic.",
    description:
      "A clean citrus profile with a fresh, refreshing finish.",
  },
  {
    id: "02",
    name: "Pink Lemon Juice",
    tone: "pink",
    image: pinkLemonJuice,
    tagline: "Soft. Fresh. Bold.",
    description:
      "A bright pink citrus expression with a smooth, refreshing character.",
  },
];

function FlavorGallery() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".collection-product",
        {
          y: 90,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.16,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".collection-products",
            start: "top 82%",
          },
        }
      );

      gsap.to(".collection-product--lemon .collection-product__image", {
        yPercent: -8,
        rotate: 2,
        ease: "none",
        scrollTrigger: {
          trigger: ".collection-product--lemon",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".collection-product--pink .collection-product__image", {
        yPercent: -10,
        rotate: -2,
        ease: "none",
        scrollTrigger: {
          trigger: ".collection-product--pink",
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
      className="collection-section"
    >
      <div className="collection-heading">
        <p className="collection-heading__eyebrow">
          THE COLLECTION
        </p>

        <h2>
          Two flavours.
          <br />
          <em>Two moods.</em>
        </h2>

        <div className="collection-heading__bottom">
          <p>
            Wilson’s keeps the collection focused:
            bright citrus and a distinctive pink refreshment.
          </p>

          <span>01 — 02</span>
        </div>
      </div>

      <div className="collection-products">
        {products.map((product) => (
          <article
            key={product.id}
            className={`collection-product collection-product--${product.tone}`}
          >
            <div className="collection-product__meta">
              <span>{product.id}</span>
              <span>WILSON’S</span>
            </div>

            <div className="collection-product__name-bg">
              {product.name}
            </div>

            <div className="collection-product__visual">
              <div className="collection-product__halo" />

              <img
                src={product.image}
                alt={`Wilson's ${product.name}`}
                className="collection-product__image"
              />

              <div className="collection-product__orb collection-product__orb--one" />
              <div className="collection-product__orb collection-product__orb--two" />
            </div>

            <div className="collection-product__content">
              <div>
                <p className="collection-product__tagline">
                  {product.tagline}
                </p>

                <h3>{product.name}</h3>

                <p className="collection-product__description">
                  {product.description}
                </p>
              </div>

              <button type="button">
                Explore flavour
                <span>→</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FlavorGallery;