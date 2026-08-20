import { Link } from "react-router-dom";

import lemonJuice from "../../assets/products/lemon-juice.png";
import pinkLemonJuice from "../../assets/products/pink-lemon-juice.png";

function FinalCTA() {
  return (
    <>
      <section className="final-cta final-cta--real">
        <div className="final-cta__glow final-cta__glow--one" />
        <div className="final-cta__glow final-cta__glow--two" />

        <div className="final-cta__content">
          <p className="final-cta__eyebrow">
            READY FOR YOUR NEXT SIP?
          </p>

          <h2>
            Refreshment,
            <br />
            <em>the Wilson’s way.</em>
          </h2>

          <p className="final-cta__description">
            Explore the collection, discover your flavor and experience
            Wilson’s beyond the bottle.
          </p>

          <div className="final-cta__actions">
            <Link to="/shop" className="final-cta__primary">
              Shop Wilson’s
              <span>→</span>
            </Link>

            <Link to="/flavors" className="final-cta__secondary">
              Explore Flavors
            </Link>
          </div>
        </div>

        <div className="final-cta__visual">
          <div className="final-cta__product-stage">
            <div className="final-cta__product-glow" />

            <div className="final-cta__product-row">
              <img
                src={lemonJuice}
                alt="Wilson's Lemon Juice"
                className="final-cta__product final-cta__product--lemon"
              />

              <img
                src={pinkLemonJuice}
                alt="Wilson's Pink Lemon Juice"
                className="final-cta__product final-cta__product--pink"
              />
            </div>

            <div className="final-cta__lemon final-cta__lemon--one" />
            <div className="final-cta__lemon final-cta__lemon--two" />

            <div className="final-cta__leaf final-cta__leaf--one" />
            <div className="final-cta__leaf final-cta__leaf--two" />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <span className="site-footer__brand-main">
              Wilson’s
            </span>

            <span className="site-footer__brand-sub">
              JUICE COMPANY · EST. 2010
            </span>
          </div>

          <div className="site-footer__links">
            <div>
              <span className="site-footer__heading">
                EXPLORE
              </span>

              <Link to="/">Home</Link>
              <Link to="/flavors">Flavors</Link>
              <Link to="/story">Our Story</Link>
              <Link to="/shop">Shop</Link>
            </div>

            <div>
              <span className="site-footer__heading">
                CONNECT
              </span>

              <Link to="/contact">Find Us</Link>
              <a href="#instagram">Instagram</a>
              <a href="#tiktok">TikTok</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>

        <div className="site-footer__statement">
          CREATE BETTER...
        </div>

        <div className="site-footer__bottom">
          <span>
            © 2026 Wilson’s Juice Company
          </span>

          <div>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default FinalCTA;