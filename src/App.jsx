import React, { useState, useMemo } from "react";
import { Coffee, ShoppingBag, Plus, Minus, X, IceCreamCone, CakeSlice } from "lucide-react";

const CATEGORIES = [
  { id: "coffee", label: "قهوه", icon: Coffee },
  { id: "dessert", label: "دسر", icon: CakeSlice },
  { id: "cold", label: "نوشیدنی سرد", icon: IceCreamCone },
];

const MENU = [
  { id: "esp", category: "coffee", name: "اسپرسو", desc: "شات غلیظ و تلخ، پایه‌ی همه‌چیز", price: 38000, mark: "E" },
  { id: "amr", category: "coffee", name: "آمریکانو", desc: "اسپرسو رقیق‌شده با آب داغ", price: 42000, mark: "A" },
  { id: "cap", category: "coffee", name: "کاپوچینو", desc: "اسپرسو، شیر بخاردیده و فوم نرم", price: 52000, mark: "C" },
  { id: "lat", category: "coffee", name: "لاته", desc: "شیر بیشتر، فوم کمتر، طعم ملایم", price: 54000, mark: "L" },
  { id: "moc", category: "coffee", name: "موکا", desc: "اسپرسو، شکلات تلخ و شیر", price: 58000, mark: "M" },
  { id: "flw", category: "coffee", name: "فلت وایت", desc: "میکروفوم مخملی روی دبل‌شات", price: 56000, mark: "F" },
  { id: "chz", category: "dessert", name: "چیزکیک", desc: "چیزکیک نیویورکی با سس توت", price: 68000, mark: "چ" },
  { id: "brw", category: "dessert", name: "براونی", desc: "براونی داغ با مغز گردو", price: 49000, mark: "ب" },
  { id: "crs", category: "dessert", name: "کروسان", desc: "کره‌ای و لایه‌لایه، تازه از فر", price: 39000, mark: "ک" },
  { id: "ckk", category: "dessert", name: "کوکی شکلاتی", desc: "کوکی درشت با تکه‌های شکلات", price: 32000, mark: "ک" },
  { id: "ilt", category: "cold", name: "آیس‌لاته", desc: "لاته سرد روی یخ خردشده", price: 56000, mark: "I" },
  { id: "iam", category: "cold", name: "آیس‌آمریکانو", desc: "آمریکانوی یخ‌زده و تلخ", price: 44000, mark: "I" },
  { id: "lmn", category: "cold", name: "لیموناد نعنا", desc: "لیموی تازه با برگ نعنا", price: 41000, mark: "L" },
  { id: "smt", category: "cold", name: "اسموتی توت‌فرنگی", desc: "توت‌فرنگی تازه با ماست", price: 62000, mark: "S" },
];

function formatToman(n) {
  return n.toLocaleString("en-US");
}

function MenuItemCard({ item, qty, onAdd, onRemove }) {
  return (
    <div className="ticket-card">
      <div className="ticket-mark">{item.mark}</div>
      <div className="ticket-body">
        <div className="ticket-row">
          <h3 className="ticket-name">{item.name}</h3>
          <span className="ticket-price">{formatToman(item.price)}<span className="unit"> ت</span></span>
        </div>
        <p className="ticket-desc">{item.desc}</p>
        <div className="ticket-action">
          {qty > 0 ? (
            <div className="stepper">
              <button className="step-btn" onClick={() => onRemove(item.id)} aria-label="کم کردن">
                <Minus size={15} />
              </button>
              <span className="step-qty">{qty}</span>
              <button className="step-btn" onClick={() => onAdd(item.id)} aria-label="اضافه کردن">
                <Plus size={15} />
              </button>
            </div>
          ) : (
            <button className="add-btn" onClick={() => onAdd(item.id)}>
              <Plus size={15} />
              افزودن
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CoffeeOrderApp() {
  const [category, setCategory] = useState("coffee");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [placed, setPlaced] = useState(false);

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id) =>
    setCart((c) => {
      const next = { ...c };
      if (!next[id]) return c;
      next[id] -= 1;
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const cartEntries = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({ item: MENU.find((m) => m.id === id), qty }))
        .filter((e) => e.item),
    [cart]
  );

  const cartCount = cartEntries.reduce((s, e) => s + e.qty, 0);
  const cartTotal = cartEntries.reduce((s, e) => s + e.qty * e.item.price, 0);

  const filtered = MENU.filter((m) => m.category === category);

  const handlePlaceOrder = () => {
    setPlaced(true);
    setTimeout(() => {
      setPlaced(false);
      setCart({});
      setCartOpen(false);
    }, 1800);
  };

  return (
    <div dir="rtl" className="app-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

        .app-root{
          --paper:#F2ECDD;
          --paper-raised:#FBF8F0;
          --ink:#2B211B;
          --ink-soft:#6B5F52;
          --rust:#AB4B2A;
          --rust-dark:#8A3B20;
          --line:#D8CDB6;
          --green:#5E7A52;
          font-family:'DM Sans', sans-serif;
          background:var(--paper);
          color:var(--ink);
          min-height:100vh;
          position:relative;
        }
        .mono{ font-family:'IBM Plex Mono', monospace; direction:ltr; unicode-bidi:isolate; }

        /* subtle paper texture */
        .app-root::before{
          content:"";
          position:fixed;
          inset:0;
          background-image: radial-gradient(circle, rgba(43,33,27,0.05) 1px, transparent 1px);
          background-size: 14px 14px;
          pointer-events:none;
          z-index:0;
        }

        button{ font-family:inherit; cursor:pointer; border:none; background:none; color:inherit; }
        *{ box-sizing:border-box; }

        /* header */
        .site-header{
          position:sticky; top:0; z-index:30;
          background:rgba(242,236,221,0.92);
          backdrop-filter:blur(6px);
          border-bottom:1px dashed var(--line);
        }
        .header-inner{
          max-width:960px; margin:0 auto;
          padding:16px 20px;
          display:flex; align-items:center; justify-content:space-between;
        }
        .brand{ display:flex; align-items:center; gap:10px; }
        .brand-badge{
          width:38px; height:38px; border-radius:50%;
          background:var(--ink); color:var(--paper);
          display:flex; align-items:center; justify-content:center;
        }
        .brand-text{ font-weight:700; font-size:17px; letter-spacing:0.2px; }
        .brand-sub{ font-size:11px; color:var(--ink-soft); font-family:'IBM Plex Mono',monospace; direction:ltr; }

        .cart-btn{
          position:relative;
          width:46px; height:46px;
          border-radius:50%;
          background:var(--ink);
          color:var(--paper);
          display:flex; align-items:center; justify-content:center;
          transition:transform .15s;
        }
        .cart-btn:active{ transform:scale(0.94); }
        .cart-badge{
          position:absolute; top:-4px; left:-4px;
          background:var(--rust); color:#fff;
          font-family:'IBM Plex Mono',monospace;
          font-size:11px; font-weight:600;
          min-width:19px; height:19px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          padding:0 4px;
        }

        /* category tabs */
        .cat-tabs{
          display:flex; gap:10px;
          max-width:960px; margin:0 auto;
          padding:18px 20px 6px;
          overflow-x:auto;
          scrollbar-width:none;
        }
        .cat-tabs::-webkit-scrollbar{ display:none; }
        .cat-tab{
          display:flex; align-items:center; gap:7px;
          padding:10px 18px;
          border-radius:999px;
          border:1px solid var(--line);
          background:var(--paper-raised);
          color:var(--ink-soft);
          font-size:14px; font-weight:500;
          white-space:nowrap;
          transition:all .18s;
          min-height:44px;
        }
        .cat-tab.active{
          background:var(--ink);
          border-color:var(--ink);
          color:var(--paper);
        }

        /* menu grid */
        .menu-wrap{ max-width:960px; margin:0 auto; padding:18px 20px 120px; position:relative; z-index:1; }
        .menu-grid{
          display:grid;
          grid-template-columns:1fr;
          gap:14px;
        }
        @media (min-width:640px){ .menu-grid{ grid-template-columns:1fr 1fr; } }
        @media (min-width:960px){ .menu-grid{ grid-template-columns:1fr 1fr 1fr; } }

        .ticket-card{
          display:flex; gap:14px;
          background:var(--paper-raised);
          border:1px solid var(--line);
          border-radius:6px;
          padding:16px;
          position:relative;
        }
        .ticket-mark{
          flex-shrink:0;
          width:44px; height:44px;
          border-radius:50%;
          border:1.5px dashed var(--rust);
          color:var(--rust-dark);
          display:flex; align-items:center; justify-content:center;
          font-family:'IBM Plex Mono',monospace;
          font-weight:600; font-size:15px;
        }
        .ticket-body{ flex:1; min-width:0; }
        .ticket-row{ display:flex; justify-content:space-between; align-items:baseline; gap:8px; }
        .ticket-name{ font-size:15.5px; font-weight:700; }
        .ticket-price{ font-family:'IBM Plex Mono',monospace; direction:ltr; font-size:14px; font-weight:600; color:var(--rust-dark); white-space:nowrap; }
        .ticket-price .unit{ font-size:11px; color:var(--ink-soft); }
        .ticket-desc{ font-size:12.5px; color:var(--ink-soft); margin-top:4px; line-height:1.6; }
        .ticket-action{ margin-top:12px; }

        .add-btn{
          display:flex; align-items:center; gap:6px;
          padding:8px 14px;
          border:1px solid var(--ink);
          border-radius:999px;
          font-size:13px; font-weight:600;
          min-height:38px;
          transition:all .18s;
        }
        .add-btn:hover{ background:var(--ink); color:var(--paper); }

        .stepper{
          display:inline-flex; align-items:center; gap:12px;
          border:1px solid var(--line);
          border-radius:999px;
          padding:4px 6px;
        }
        .step-btn{
          width:30px; height:30px;
          border-radius:50%;
          background:var(--paper);
          border:1px solid var(--line);
          display:flex; align-items:center; justify-content:center;
        }
        .step-btn:active{ transform:scale(0.92); }
        .step-qty{ font-family:'IBM Plex Mono',monospace; font-weight:600; min-width:16px; text-align:center; }

        /* cart overlay */
        .overlay{
          position:fixed; inset:0;
          background:rgba(43,33,27,0.45);
          z-index:40;
          opacity:0; pointer-events:none;
          transition:opacity .25s;
        }
        .overlay.open{ opacity:1; pointer-events:auto; }

        .cart-panel{
          position:fixed; top:0; bottom:0; left:0;
          width:min(400px, 100%);
          background:var(--paper-raised);
          z-index:50;
          transform:translateX(-100%);
          transition:transform .3s cubic-bezier(.4,0,.2,1);
          display:flex; flex-direction:column;
          box-shadow:8px 0 30px rgba(43,33,27,0.15);
        }
        .cart-panel.open{ transform:translateX(0); }

        .cart-header{
          display:flex; align-items:center; justify-content:space-between;
          padding:20px; border-bottom:1px dashed var(--line);
        }
        .cart-title{ font-size:17px; font-weight:700; }
        .close-btn{
          width:36px; height:36px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          border:1px solid var(--line);
        }

        .cart-items{ flex:1; overflow-y:auto; padding:16px 20px; }
        .cart-empty{ text-align:center; color:var(--ink-soft); font-size:14px; padding:60px 20px; }

        .cart-line{
          display:flex; align-items:center; gap:10px;
          padding:10px 0;
          border-bottom:1px dotted var(--line);
        }
        .cart-line-name{ flex:1; font-size:14px; font-weight:600; }
        .cart-line-qty{ font-family:'IBM Plex Mono',monospace; font-size:12.5px; color:var(--ink-soft); }
        .cart-line-price{ font-family:'IBM Plex Mono',monospace; direction:ltr; font-size:13.5px; font-weight:600; }

        .cart-footer{
          border-top:1px dashed var(--line);
          padding:18px 20px 22px;
        }
        .cart-total-row{
          display:flex; justify-content:space-between; align-items:baseline;
          margin-bottom:16px;
        }
        .cart-total-label{ font-size:14px; color:var(--ink-soft); }
        .cart-total-amount{ font-family:'IBM Plex Mono',monospace; direction:ltr; font-size:20px; font-weight:700; color:var(--rust-dark); }

        .place-order-btn{
          width:100%;
          background:var(--rust);
          color:#fff;
          padding:15px;
          border-radius:8px;
          font-size:15px; font-weight:700;
          text-align:center;
          transition:background .18s;
          min-height:48px;
        }
        .place-order-btn:hover{ background:var(--rust-dark); }
        .place-order-btn:disabled{ opacity:0.5; }

        .placed-msg{
          text-align:center; padding:60px 20px;
        }
        .placed-stamp{
          display:inline-block;
          border:2px solid var(--green);
          color:var(--green);
          font-family:'IBM Plex Mono',monospace;
          font-weight:700;
          padding:10px 20px;
          border-radius:6px;
          transform:rotate(-4deg);
          margin-bottom:14px;
        }
      `}</style>

      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-badge"><Coffee size={19} /></div>
            <div>
              <div className="brand-text">میز کافه</div>
              <div className="brand-sub">order.ticket</div>
            </div>
          </div>
          <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label="سبد سفارش">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </header>

      <nav className="cat-tabs">
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              className={`cat-tab ${category === c.id ? "active" : ""}`}
              onClick={() => setCategory(c.id)}
            >
              <Icon size={15} />
              {c.label}
            </button>
          );
        })}
      </nav>

      <main className="menu-wrap">
        <div className="menu-grid">
          {filtered.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              qty={cart[item.id] || 0}
              onAdd={add}
              onRemove={remove}
            />
          ))}
        </div>
      </main>

      <div className={`overlay ${cartOpen ? "open" : ""}`} onClick={() => setCartOpen(false)} />

      <aside className={`cart-panel ${cartOpen ? "open" : ""}`} aria-label="سبد سفارش">
        <div className="cart-header">
          <span className="cart-title">سفارش شما</span>
          <button className="close-btn" onClick={() => setCartOpen(false)} aria-label="بستن">
            <X size={17} />
          </button>
        </div>

        {placed ? (
          <div className="placed-msg">
            <div className="placed-stamp">ثبت شد ✓</div>
            <p style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>سفارش شما برای آماده‌سازی ارسال شد.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartEntries.length === 0 ? (
                <div className="cart-empty">سبد سفارش خالیه. یه چیزی از منو انتخاب کن ☕</div>
              ) : (
                cartEntries.map(({ item, qty }) => (
                  <div className="cart-line" key={item.id}>
                    <span className="cart-line-name">{item.name}</span>
                    <span className="cart-line-qty">×{qty}</span>
                    <span className="cart-line-price">{formatToman(item.price * qty)}</span>
                  </div>
                ))
              )}
            </div>
            <div className="cart-footer">
              <div className="cart-total-row">
                <span className="cart-total-label">جمع کل</span>
                <span className="cart-total-amount">{formatToman(cartTotal)} <span style={{ fontSize: 12 }}>تومان</span></span>
              </div>
              <button className="place-order-btn" disabled={cartEntries.length === 0} onClick={handlePlaceOrder}>
                ثبت سفارش
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}