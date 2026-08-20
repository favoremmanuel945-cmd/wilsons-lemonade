import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import wilsonsLemon from "../assets/products/wilsons-lemon.png";
import wilsonsPink from "../assets/products/wilsons-pink.png";
import lemonJuice from "../assets/products/lemon-juice.png";
import pinkLemonJuice from "../assets/products/pink-lemon-juice.png";

const products = [
  {
    id: "wilsons-lemon-2l",
    name: "Old-Fashioned Lemonade",
    shortName: "Lemon Juice",
    size: "2L",
    price: 1500,
    image: wilsonsLemon,
    tone: "lemon",
    description:
      "The larger Wilson’s Old-Fashioned Lemonade bottle with a bright citrus profile and classic refreshing finish.",
  },
  {
    id: "wilsons-pink-2l",
    name: "Pink Lemon Juice",
    shortName: "Pink Lemon",
    size: "2L",
    price: 2000,
    image: wilsonsPink,
    tone: "pink",
    description:
      "The larger Wilson’s Pink Lemon Juice bottle with a vibrant identity and refreshing citrus character.",
  },
  {
    id: "lemon-juice",
    name: "Lemon Juice",
    shortName: "Lemon Juice",
    size: "Classic",
    price: 1500,
    image: lemonJuice,
    tone: "lemon-soft",
    description:
      "A bright Wilson’s lemon refreshment with clean citrus character and an easy chilled finish.",
  },
  {
    id: "pink-lemon-juice",
    name: "Pink Lemon Juice",
    shortName: "Pink Lemon",
    size: "Classic",
    price: 2000,
    image: pinkLemonJuice,
    tone: "pink-soft",
    description:
      "A playful pink citrus variation with the same refreshing Wilson’s personality in a distinct bottle format.",
  },
];

function formatNaira(value) {
  return `₦${value.toLocaleString("en-NG")}`;
}

function ShopPage() {
  const initialQuantities = products.reduce(
    (accumulator, product) => {
      accumulator[product.id] = 1;
      return accumulator;
    },
    {}
  );

  const [quantities, setQuantities] =
    useState(initialQuantities);

  const [cart, setCart] = useState([]);

  const updateQuantity = (id, amount) => {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(
        1,
        current[id] + amount
      ),
    }));
  };

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find(
        (item) =>
          item.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity +
                  quantities[product.id],
              }
            : item
        );
      }

      return [
        ...current,
        {
          ...product,
          quantity:
            quantities[product.id],
        },
      ];
    });
  };

  const cartCount = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + item.quantity,
        0
      ),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total +
          item.price *
            item.quantity,
        0
      ),
    [cart]
  );

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div className="shop-hero__copy">
          <p className="shop-page__eyebrow">
            SHOP WILSON’S
          </p>

          <h1>
            Pick your
            <br />
            <em>refreshment.</em>
          </h1>

          <p className="shop-hero__description">
            Explore Wilson’s Lemon Juice and Pink Lemon Juice
            across the available bottle formats.
          </p>

          <div className="shop-hero__cart-status">
            <span>CART</span>

            <strong>{cartCount}</strong>
          </div>
        </div>

        <div className="shop-hero__visual">
          <div className="shop-hero__glow" />

          <img
            src={wilsonsLemon}
            alt="Wilson's Old-Fashioned Lemonade"
            className="shop-hero__product shop-hero__product--lemon"
          />

          <img
            src={wilsonsPink}
            alt="Wilson's Pink Lemon Juice"
            className="shop-hero__product shop-hero__product--pink"
          />

          <img
            src={lemonJuice}
            alt="Wilson's Lemon Juice"
            className="shop-hero__product shop-hero__product--lemon-small"
          />

          <img
            src={pinkLemonJuice}
            alt="Wilson's Pink Lemon Juice"
            className="shop-hero__product shop-hero__product--pink-small"
          />
        </div>
      </section>

      <section
        id="shop-products"
        className="shop-products"
      >
        <div className="shop-products__heading">
          <p className="shop-page__eyebrow">
            THE COLLECTION
          </p>

          <h2>
            Four bottles.
            <br />
            <em>Two flavors.</em>
          </h2>

          <p className="shop-products__intro">
            Choose your preferred Wilson’s bottle format in
            Lemon Juice or Pink Lemon Juice.
          </p>
        </div>

        <div className="shop-products__grid">
          {products.map((product, index) => (
            <article
              key={product.id}
              className={`shop-product shop-product--${product.tone}`}
            >
              <div className="shop-product__top">
                <span>
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </span>

                <span>{product.size}</span>
              </div>

              <div className="shop-product__visual">
                <div className="shop-product__halo" />

                <img
                  src={product.image}
                  alt={`Wilson's ${product.name}`}
                  className="shop-product__image"
                />
              </div>

              <div className="shop-product__content">
                <div className="shop-product__details">
                  <p className="shop-product__label">
                    WILSON’S JUICE COMPANY
                  </p>

                  <h3>
                    {product.name}
                  </h3>

                  <p className="shop-product__description">
                    {product.description}
                  </p>

                  <strong className="shop-product__price">
                    {formatNaira(
                      product.price
                    )}
                  </strong>
                </div>

                <div className="shop-product__purchase">
                  <div className="shop-product__quantity">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          product.id,
                          -1
                        )
                      }
                      aria-label={`Reduce ${product.shortName} quantity`}
                    >
                      −
                    </button>

                    <span>
                      {
                        quantities[
                          product.id
                        ]
                      }
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          product.id,
                          1
                        )
                      }
                      aria-label={`Increase ${product.shortName} quantity`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="shop-product__add"
                    onClick={() =>
                      addToCart(product)
                    }
                  >
                    Add to Cart
                    <span>→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shop-cart">
        <div className="shop-cart__heading">
          <p className="shop-page__eyebrow">
            YOUR CART
          </p>

          <h2>
            Ready when
            <br />
            <em>you are.</em>
          </h2>
        </div>

        <div className="shop-cart__panel">
          {cart.length === 0 ? (
            <div className="shop-cart__empty">
              <p>
                Your cart is currently empty.
              </p>

              <a href="#shop-products">
                Start shopping
                <span>↓</span>
              </a>
            </div>
          ) : (
            <>
              <div className="shop-cart__items">
                {cart.map((item) => (
                  <article
                    key={item.id}
                    className="shop-cart__item"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="shop-cart__item-copy">
                      <span>
                        Wilson’s · {item.size}
                      </span>

                      <h3>
                        {item.name}
                      </h3>

                      <p>
                        Qty. {item.quantity}
                      </p>
                    </div>

                    <strong>
                      {formatNaira(
                        item.price *
                          item.quantity
                      )}
                    </strong>
                  </article>
                ))}
              </div>

              <div className="shop-cart__summary">
                <div>
                  <span>SUBTOTAL</span>

                  <strong>
                    {formatNaira(
                      subtotal
                    )}
                  </strong>
                </div>

                <p>
                  Delivery fees and payment
                  details will be confirmed
                  during checkout.
                </p>

                <button
                  type="button"
                  className="shop-cart__checkout"
                >
                  Continue to Checkout
                  <span>→</span>
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="shop-footer-cta">
        <p className="shop-page__eyebrow">
          STILL DECIDING?
        </p>

        <h2>
          Meet both
          <br />
          <em>flavors.</em>
        </h2>

        <Link to="/flavors">
          Explore Flavors
          <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default ShopPage;