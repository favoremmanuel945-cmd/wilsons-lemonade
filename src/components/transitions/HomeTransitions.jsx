import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function HomeTransitions() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const revealSelectors = [
        ".collection-heading",
        ".ingredients-editorial__header",
        ".product-showcase__heading",
        ".brand-story__copy",
        ".final-cta__content",
      ];

      revealSelectors.forEach((selector) => {
        gsap.utils.toArray(selector).forEach((element) => {
          gsap.fromTo(
            element,
            {
              opacity: 0,
              y: 55,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      });

      gsap.utils
        .toArray(".homepage-section-accent")
        .forEach((accent) => {
          gsap.fromTo(
            accent,
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: accent,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });

      gsap.utils
        .toArray(".collection-product")
        .forEach((card, index) => {
          gsap.to(card, {
            yPercent:
              index % 2 === 0
                ? -2.5
                : -4,

            ease: "none",

            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });

      gsap.to(".ingredients-editorial__grid", {
        yPercent: -2,
        ease: "none",
        scrollTrigger: {
          trigger: ".ingredients-editorial",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".product-showcase__card--real", {
        yPercent: -3,
        ease: "none",
        scrollTrigger: {
          trigger: ".product-showcase--real",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".brand-story__visual", {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: ".brand-story",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".final-cta__product-stage", {
        yPercent: -3,
        ease: "none",
        scrollTrigger: {
          trigger: ".final-cta--real",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      ScrollTrigger.refresh();
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}

export default HomeTransitions;