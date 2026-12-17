
const { useMemo, useState } = React;

const initialProducts = [
  { id: 1, name: "Qizil olma", category: "Mevalar", price: 12000, oldPrice: 15000, unit: "kg", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700" },
  { id: 2, name: "Banan", category: "Mevalar", price: 25000, unit: "kg", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700" },
  { id: 3, name: "Yangi qulupnay", category: "Mevalar", price: 32000, oldPrice: 38000, unit: "kg", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=700" },
  { id: 4, name: "Pomidor", category: "Sabzavotlar", price: 16000, unit: "kg", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700" },
  { id: 5, name: "Bodring", category: "Sabzavotlar", price: 9000, unit: "kg", image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=700" },
  { id: 6, name: "Yangi sut", category: "Sut mahsulotlari", price: 14000, unit: "dona", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700" },
  { id: 7, name: "Pishloq", category: "Sut mahsulotlari", price: 35000, unit: "dona", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=700" },
  { id: 8, name: "Qishloq noni", category: "Non mahsulotlari", price: 5000, unit: "dona", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700" },
  { id: 9, name: "Apelsin sharbati", category: "Ichimliklar", price: 18000, unit: "litr", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700" },
  { id: 10, name: "Mineral suv", category: "Ichimliklar", price: 5000, unit: "dona", image: "https://images.unsplash.com/photo-1606168094336-48f2057b5b2c?w=700" },
];

const categoryList = [
  { name: "Barchasi", icon: "✨" },
  { name: "Mevalar", icon: "🍓" },
  { name: "Sabzavotlar", icon: "🥑" },
  { name: "Sut mahsulotlari", icon: "🥛" },
  { name: "Non mahsulotlari", icon: "🥖" },
  { name: "Ichimliklar", icon: "🧃" },
];

const money = (n) => new Intl.NumberFormat("uz-UZ").format(n) + " so'm";

function App() {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("Barchasi");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Naqd pul",
  });

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        category === "Barchasi" || p.category === category;
      const matchSearch = p.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [products, category, search]);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    setCart((old) => {
      const found = old.find((item) => item.id === product.id);

      if (found) {
        return old.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...old, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart((old) =>
      old
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function goTo(id) {
    setActiveTab(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function submitOrder(e) {
    e.preventDefault();

    if (cart.length === 0) return;

    const order = {
      ...customer,
      items: cart,
      total,
      createdAt: new Date().toLocaleString(),
    };

    const key = "megamura_orders";
    const previous = JSON.parse(localStorage.getItem(key) || "[]");

    localStorage.setItem(
      key,
      JSON.stringify([...previous, order])
    );

    alert("Buyurtmangiz qabul qilindi. Rahmat!");

    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);

    setCustomer({
      name: "",
      phone: "",
      address: "",
      payment: "Naqd pul",
    });
  }

  return (
    <div className={dark ? "store dark" : "store"}>
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          onClick={() => setActiveTab("home")}
        >
          <span className="brand-mark">M</span>
          <span>
            MEGA<span className="brand-green">MURA</span>
          </span>
        </a>

        <div className="top-actions">
          <button
            className="round-action"
            onClick={() => setDark(!dark)}
            aria-label="Rang rejimi"
          >
            {dark ? "☀️" : "☾"}
          </button>

          <button
            className="header-cart"
            onClick={() => setCartOpen(true)}
          >
            <span>🛒</span>
            <b>{count}</b>
          </button>
        </div>
      </header>

      <main>
        <section className="welcome" id="home">
          <div className="welcome-copy">
            <span className="eyebrow">
              <i /> SIZNING ONLAYN SUPERMARKETINGIZ
            </span>

            <h1>
              Yaxshi xarid.
              <br />
              <em>Yaxshi kayfiyat.</em>
            </h1>

            <p>
              Har kuni kerakli mahsulotlar — endi bir joyda,
              bir necha bosishda.
            </p>

            <button
              className="primary-btn"
              onClick={() => goTo("products")}
            >
              Xaridni boshlash <span>→</span>
            </button>
          </div>

          <div className="welcome-photo">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
              alt="Yangi meva va sabzavotlar"
            />

            <div className="photo-tag">
              <span>🌿</span>
              <div>
                <b>Har kuni yangi</b>
                <small>Saralangan mahsulotlar</small>
              </div>
            </div>
          </div>

          <div className="welcome-sticker">
            FRESH
            <br />
            <span>&</span>
            <br />
            GOOD
          </div>
        </section>

        <section className="benefit-strip">
          <div>
            <span>🚚</span>
            <p>
              <b>Yetkazib berish</b>
              <small>Qulay buyurtma</small>
            </p>
          </div>

          <div>
            <span>🥬</span>
            <p>
              <b>Yangi mahsulotlar</b>
              <small>Sifatli tanlov</small>
            </p>
          </div>

          <div>
            <span>💚</span>
            <p>
              <b>Ishonchli xarid</b>
              <small>MEGAMURA bilan</small>
            </p>
          </div>
        </section>

        <section className="shop-section" id="products">
          <div className="section-title">
            <div>
              <span className="eyebrow">SIZ UCHUN TANLADIK</span>
              <h2>Mahsulotlar</h2>
            </div>
            <span className="result-count">
              {filteredProducts.length} ta mahsulot
            </span>
          </div>

          <div className="category-row">
            {categoryList.map((item) => (
              <button
                key={item.name}
                className={
                  category === item.name
                    ? "category-chip selected"
                    : "category-chip"
                }
                onClick={() => setCategory(item.name)}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </div>

          <label className="search-box">
            <span>⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Nima qidiryapsiz?"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                type="button"
              >
                ×
              </button>
            )}
          </label>

          <div className="product-grid">
            {filteredProducts.map((p) => {
              const quantity =
                cart.find((item) => item.id === p.id)?.quantity || 0;

              return (
                <article className="product-card" key={p.id}>
                  <div className="product-photo">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                    />

                    {p.oldPrice && (
                      <span className="discount">
                        −
                        {Math.round(
                          (1 - p.price / p.oldPrice) * 100
                        )}
                        %
                      </span>
                    )}
                  </div>

                  <div className="product-info">
                    <span className="product-category">
                      {p.category}
                    </span>

                    <h3>{p.name}</h3>

                    <div className="price-line">
                      <b>{money(p.price)}</b>
                      {p.oldPrice && (
                        <del>{money(p.oldPrice)}</del>
                      )}
                    </div>

                    <span className="unit-label">
                      1 {p.unit} uchun
                    </span>

                    {quantity === 0 ? (
                      <button
                        className="add-product"
                        onClick={() => addToCart(p)}
                      >
                        ＋ Savatga
                      </button>
                    ) : (
                      <div className="product-quantity">
                        <button
                          onClick={() =>
                            changeQuantity(p.id, -1)
                          }
                        >
                          −
                        </button>

                        <b>{quantity}</b>

                        <button
                          onClick={() =>
                            changeQuantity(p.id, 1)
                          }
                        >
                          ＋
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-results">
              Bu nomdagi mahsulot topilmadi.
            </div>
          )}
        </section>

        <section className="promo-banner" id="about">
          <div>
            <span className="eyebrow">
              MEGAMURA — SIZ BILAN
            </span>
            <h2>
              Yaxshi mahsulotlar
              <br />
              yaqinroq bo‘lsin.
            </h2>
            <p>
              Sevimli mahsulotlaringizni tanlang va qulay xarid qiling.
            </p>
          </div>

          <div className="promo-emoji">🛍️</div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">M</span>
          <span>
            MEGA<span className="brand-green">MURA</span>
          </span>
        </a>

        <p>Har kuni yangi tanlov, qulay xarid.</p>
        <small>© 2026 MEGAMURA</small>
      </footer>

      <nav className="bottom-nav">
        <button
          className={
            activeTab === "home" ? "nav-item active" : "nav-item"
          }
          onClick={() => goTo("home")}
        >
          <span>⌂</span>
          <small>Bosh sahifa</small>
        </button>

        <button
          className={
            activeTab === "products"
              ? "nav-item active"
              : "nav-item"
          }
          onClick={() => goTo("products")}
        >
          <span>▦</span>
          <small>Mahsulotlar</small>
        </button>

        <button
          className="nav-item nav-cart"
          onClick={() => setCartOpen(true)}
        >
          <span>
            🛒<i>{count}</i>
          </span>
          <small>Savat</small>
        </button>

        <button
          className={
            activeTab === "about" ? "nav-item active" : "nav-item"
          }
          onClick={() => goTo("about")}
        >
          <span>♡</span>
          <small>Biz haqimizda</small>
        </button>
      </nav>

      {cartOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <section
            className="cart-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="eyebrow">XARIDLARINGIZ</span>
                <h2>
                  Savatim <small>({count})</small>
                </h2>
              </div>

              <button
                className="modal-close"
                onClick={() => setCartOpen(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>🛍️</span>
                <h3>Savatingiz bo‘sh</h3>
                <p>
                  Mahsulotlarni tanlab, xaridni boshlang.
                </p>

                <button
                  className="primary-btn"
                  onClick={() => setCartOpen(false)}
                >
                  Xaridga qaytish
                </button>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cart.map((item) => (
                    <div className="cart-row" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-description">
                        <b>{item.name}</b>
                        <small>
                          {money(item.price)} / {item.unit}
                        </small>
                        <strong>
                          {money(item.price * item.quantity)}
                        </strong>
                      </div>

                      <div className="qty-control">
                        <button
                          onClick={() =>
                            changeQuantity(item.id, -1)
                          }
                        >
                          −
                        </button>
                        <b>{item.quantity}</b>
                        <button
                          onClick={() =>
                            changeQuantity(item.id, 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-bottom">
                  <div className="total-line">
                    <span>Jami summa</span>
                    <b>{money(total)}</b>
                  </div>

                  <button
                    className="primary-btn full-btn"
                    onClick={() => setCheckoutOpen(true)}
                  >
                    Buyurtmani rasmiylashtirish →
                  </button>

                  <button
                    className="text-btn"
                    onClick={() => setCartOpen(false)}
                  >
                    Xaridni davom ettirish
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="modal-backdrop checkout-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >
          <form
            className="checkout-modal"
            onSubmit={submitOrder}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="eyebrow">OXIRGI QADAM</span>
                <h2>Buyurtma berish</h2>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setCheckoutOpen(false)}
              >
                ×
              </button>
            </div>

            <label>
              Ism familiya
              <input
                required
                value={customer.name}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    name: e.target.value,
                  })
                }
                placeholder="Ismingizni kiriting"
              />
            </label>

            <label>
              Telefon raqami
              <input
                required
                type="tel"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    phone: e.target.value,
                  })
                }
                placeholder="+998 90 123 45 67"
              />
            </label>

            <label>
              Yetkazib berish manzili
              <textarea
                required
                value={customer.address}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    address: e.target.value,
                  })
                }
                placeholder="Manzilingizni yozing"
              />
            </label>

            <label>
              To‘lov usuli
              <select
                value={customer.payment}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    payment: e.target.value,
                  })
                }
              >
                <option>Naqd pul</option>
                <option>Click</option>
                <option>Payme</option>
                <option>Uzum Bank</option>
              </select>
            </label>

            <div className="checkout-total">
              <span>To‘lov summasi</span>
              <b>{money(total)}</b>
            </div>

            <button className="primary-btn full-btn" type="submit">
              Buyurtmani yuborish
            </button>

            <small className="demo-note">
              Hozircha buyurtmalar brauzerda demo sifatida saqlanadi.
              Haqiqiy buyurtmalar uchun Supabase ulanishi kerak.
            </small>
          </form>
        </div>
      )}
    </div>
  );
}


ReactDOM.createRoot(document.getElementById("root")).render(<App />);
