import { useRef } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import lemonJuice from "../../assets/products/lemon-juice.png";
import pinkLemonJuice from "../../assets/products/pink-lemon-juice.png";

function ProductShowcase() {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 18,
    mass: 0.35,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 18,
    mass: 0.35,
  });

  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-7, 7]
  );

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    [7, -7]
  );

  const lemonX = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-22, 22]
  );

  const lemonY = useTransform(
    smoothY,
    [-0.5, 0.5],
    [-16, 16]
  );

  const pinkX = useTransform(
    smoothX,
    [-0.5, 0.5],
    [18, -18]
  );

  const pinkY = useTransform(
    smoothY,
    [-0.5, 0.5],
    [12, -12]
  );

  const glowX = useTransform(
    smoothX,
    [-0.5, 0.5],
    ["38%", "62%"]
  );

  const glowY = useTransform(
    smoothY,
    [-0.5, 0.5],
    ["40%", "60%"]
  );

  const handleMouseMove = (event) => {
    const bounds =
      cardRef.current?.getBoundingClientRect();

    if (!bounds) return;

    const x =
      (event.clientX - bounds.left) /
        bounds.width -
      0.5;

    const y =
      (event.clientY - bounds.top) /
        bounds.height -
      0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="product-showcase product-showcase--real">
      <div className="product-showcase__heading">
        <div>
          <p className="product-showcase__eyebrow">
            THE SIGNATURE PAIR
          </p>

          <h2>
            Two bottles.
            <br />
            <em>One Wilson’s world.</em>
          </h2>
        </div>

        <p className="product-showcase__intro">
          Lemon Juice and Pink Lemon Juice,
          presented as the two distinct sides
          of Wilson’s refreshment.
        </p>
      </div>

      <div className="product-showcase__layout">
        <motion.div
          ref={cardRef}
          className="product-showcase__card product-showcase__card--real"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
          }}
        >
          <motion.div
            className="product-showcase__glow product-showcase__glow--real"
            style={{
              left: glowX,
              top: glowY,
            }}
          />

          <div className="product-showcase__ambient product-showcase__ambient--one" />
          <div className="product-showcase__ambient product-showcase__ambient--two" />

          <div className="product-showcase__display-copy">
            <span>WILSON’S</span>
            <strong>REFRESHMENT</strong>
          </div>

          <motion.div
            className="product-showcase__real-product product-showcase__real-product--lemon"
            style={{
              x: lemonX,
              y: lemonY,
            }}
          >
            <img
              src={lemonJuice}
              alt="Wilson's Lemon Juice"
            />
          </motion.div>

          <motion.div
            className="product-showcase__real-product product-showcase__real-product--pink"
            style={{
              x: pinkX,
              y: pinkY,
            }}
          >
            <img
              src={pinkLemonJuice}
              alt="Wilson's Pink Lemon Juice"
            />
          </motion.div>

          <div className="product-showcase__floating-label product-showcase__floating-label--lemon">
            <span>01</span>
            <p>LEMON JUICE</p>
          </div>

          <div className="product-showcase__floating-label product-showcase__floating-label--pink">
            <span>02</span>
            <p>PINK LEMON JUICE</p>
          </div>

          <div className="product-showcase__hint">
            <span>MOVE</span>

            <div />

            <span>EXPLORE</span>
          </div>
        </motion.div>

        <div className="product-showcase__details">
          <article>
            <span>01</span>

            <div>
              <h3>Lemon Juice</h3>

              <p>
                Bright, familiar citrus with a
                crisp Wilson’s finish.
              </p>
            </div>
          </article>

          <article>
            <span>02</span>

            <div>
              <h3>Pink Lemon Juice</h3>

              <p>
                A softer pink expression with
                a bold visual identity of its
                own.
              </p>
            </div>
          </article>

          <article>
            <span>03</span>

            <div>
              <h3>Made to refresh</h3>

              <p>
                Two flavours, kept deliberately
                focused and unmistakably
                Wilson’s.
              </p>
            </div>
          </article>

          <Link
            to="/flavors"
            className="product-showcase__button"
          >
            Explore the collection
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductShowcase;