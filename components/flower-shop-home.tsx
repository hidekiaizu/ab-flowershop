"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { catalogCategories, catalogProducts } from "@/data/catalog";

type IconProps = { className?: string };

const products = catalogProducts;

const navigation = [
  ["Summer sale", "#flowers"],
  ["Occasions", "#occasions"],
  ["Flowers", "#flowers"],
  ["Plants", "#occasions"],
  ["Sympathy", "#occasions"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

function SearchIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>;
}

function UserIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3.8" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></svg>;
}

function CartIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6" /><circle cx="9.5" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>;
}

function ArrowIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" /></svg>;
}

function TruckIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 32 32" aria-hidden="true"><path d="M4 8h16v14H4zM20 14h5l3 3v5h-8zM8 26a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM24 26a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /><path d="M4 18h16" /></svg>;
}

function BloomIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="3" /><path d="M16 13c-5-7-11-1-6 3-8-1-8 8 0 6-5 6 2 10 6 3 4 7 11 3 6-3 8 2 8-7 0-6 5-4-1-10-6-3Z" /></svg>;
}

function LeafIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 32 32" aria-hidden="true"><path d="M26 5C13 5 6 11 6 20c0 4 3 7 7 7 9 0 13-8 13-22Z" /><path d="M6 27C10 18 16 13 23 9" /></svg>;
}

function PhoneIcon({ className }: IconProps) {
  return <svg className={className} viewBox="0 0 32 32" aria-hidden="true"><path d="m11 5 3 5-3 3c2 4 4 6 8 8l3-3 5 3c-1 5-3 6-6 6C12 25 7 20 5 11c0-3 1-5 6-6Z" /><path d="M21 6c3 1 5 3 5 6M21 10c1 .5 2 1.5 2 3" /></svg>;
}

export function FlowerShopHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<(typeof catalogCategories)[number]>("All flowers");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartItem, setCartItem] = useState(products[0]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, cartOpen]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch = !query || `${product.name} ${product.category} ${product.tag}`.toLowerCase().includes(query);
      const matchesCategory = selectedCategory === "All flowers" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  }

  function addToCart(product: (typeof products)[number]) {
    setCartCount((count) => count + 1);
    setCartItem(product);
    showToast(`${product.name} added to your cart`);
  }

  function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  }

  return (
    <main className="site-shell">
      <div className="announcement">Limited time only: free delivery on orders $50+ <span aria-hidden="true">•</span> Use code: FREEDOM</div>

      <header className="site-header">
        <div className="nav-inner">
          <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-nav"><span /><span /><span /><span className="sr-only">Toggle menu</span></button>
          <button className="wordmark" type="button" onClick={() => scrollTo("top")} aria-label="A and B Flower Shop home"><span>A &amp; B</span><small>Flower shop</small></button>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map(([label, href]) => <a key={label} href={href}>{label}{label === "Occasions" || label === "Flowers" ? <span className="chevron" aria-hidden="true">⌄</span> : null}</a>)}
          </nav>
          <div className="nav-actions">
            <button className="icon-button" type="button" onClick={() => setSearchOpen((open) => !open)} aria-expanded={searchOpen} aria-label="Search flowers"><SearchIcon /></button>
            <button className="icon-button account-button" type="button" onClick={() => showToast("Account sign-in is coming soon")} aria-label="Open account"><UserIcon /></button>
            <button className="icon-button cart-button" type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart with ${cartCount} items`}><CartIcon /><span className="cart-bubble">{cartCount}</span></button>
          </div>
        </div>
        {searchOpen && <div className="search-row"><div className="search-inner"><SearchIcon /><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search bouquets, roses, tulips..." aria-label="Search flowers" /><button type="button" onClick={() => { setSearch(""); setSearchOpen(false); }}>Close</button></div></div>}
        {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowIcon /></a>)}</nav>}
      </header>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Hand-arranged in New York</p>
          <h1>Fresh flowers.<br />Delivered today.</h1>
          <p className="hero-description">Hand-arranged with care and delivered with love. Same-day delivery available across the city.</p>
          <div className="hero-actions"><button className="button button-primary" type="button" onClick={() => scrollTo("flowers")}>Shop now <ArrowIcon /></button><button className="text-link" type="button" onClick={() => scrollTo("sale")}>Summer sale <ArrowIcon /></button></div>
        </div>
        <div className="hero-art"><Image src="/images/hero-bouquet.png" alt="Colorful mixed bouquet with a sunflower in a glass vase" width={1536} height={1024} priority /><div className="hero-note">A little<br /><em>joy</em> delivered</div></div>
      </section>

      <section id="flowers" className="best-sellers section-container">
        <div className="section-head"><div><p className="section-title">Shop the catalog</p><p className="section-subtitle">Fresh from our Bleecker Street shop.</p></div><a className="view-link" href="https://www.ubereats.com/store/a-%26-b-flower-shop-171-bleecker-st/vxAnyj6mX7mYBQMHv-neHQ" target="_blank" rel="noreferrer">Order on Uber Eats <ArrowIcon /></a></div>
        <div className="category-tabs" role="group" aria-label="Filter flowers by category">
          {catalogCategories.map((category) => <button key={category} type="button" className={selectedCategory === category ? "is-active" : ""} aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category}</button>)}
        </div>
        {filteredProducts.length > 0 ? <div className="product-grid">{filteredProducts.map((product) => <article className="product-card" key={product.id}>
          <div className="product-image-wrap"><Image src={product.image} alt={`${product.name} arrangement`} fill sizes="(max-width: 760px) 50vw, 20vw" /><span className="product-tag">{product.tag}</span><button type="button" className="image-add" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>+</button></div>
          <div className="product-copy"><h2>{product.name}</h2><p className="product-details">{product.category}</p><p><strong>{product.price}</strong></p></div>
          <button type="button" className="quick-add" onClick={() => addToCart(product)}>Add to cart <ArrowIcon /></button>
        </article>)}</div> : <div className="empty-search">No flowers found. Try “roses”, “sunflowers”, or “bouquet”.</div>}
      </section>

      <section id="sale" className="sale-strip"><div className="sale-inner"><div><p className="eyebrow">A little extra</p><h2>Flowers make<br /><em>every day</em> better.</h2></div><p>Say it with flowers, just because. Enjoy free delivery on orders $50+ for a limited time.</p><button className="button button-light" type="button" onClick={() => scrollTo("flowers")}>Shop the sale <ArrowIcon /></button></div></section>

      <section className="service-section section-container" aria-label="A and B Flower Shop service promises"><div className="service-grid">
        <div className="service-item"><TruckIcon /><div><h3>Same-day delivery</h3><p>Order by 2PM for same-day delivery in your area.</p></div></div>
        <div className="service-item"><BloomIcon /><div><h3>Hand-arranged</h3><p>Each bouquet is arranged by our local florists.</p></div></div>
        <div className="service-item"><LeafIcon /><div><h3>Fresh &amp; local</h3><p>We use the freshest flowers sourced from local growers.</p></div></div>
        <div className="service-item"><PhoneIcon /><div><h3>Customer care</h3><p>Need help? Call us anytime at <a href="tel:+12126757335">(212) 675-7335</a>.</p></div></div>
      </div></section>

      <section id="occasions" className="occasion-section section-container"><div className="section-head"><div><p className="section-title">Shop by occasion</p><p className="section-subtitle">The right flowers for every feeling.</p></div><button className="view-link" type="button" onClick={() => scrollTo("flowers")}>Explore occasions <ArrowIcon /></button></div><div className="occasion-grid"><button type="button" className="occasion-card occasion-card-birthday" onClick={() => { setSearch("colorful"); setSelectedCategory("All flowers"); scrollTo("flowers"); }}><span>01</span><strong>Make it a<br /><em>celebration</em></strong><ArrowIcon /></button><button type="button" className="occasion-card occasion-card-love" onClick={() => { setSearch("roses"); setSelectedCategory("All flowers"); scrollTo("flowers"); }}><span>02</span><strong>Say it<br /><em>with love</em></strong><ArrowIcon /></button><button type="button" className="occasion-card occasion-card-just" onClick={() => { setSearch(""); setSelectedCategory("All flowers"); scrollTo("flowers"); }}><span>03</span><strong>Just because<br /><em>is enough</em></strong><ArrowIcon /></button></div></section>

      <section id="about" className="about-section"><div className="about-inner"><div><p className="eyebrow">Flowers with a point of view</p><h2>Made for the<br /><em>moments</em> that matter.</h2></div><p>From the first stem in the market to the last bow on your doorstep, A&amp;B makes flowers feel personal. Our designers work with the season, the feeling, and a little bit of imagination.</p><button className="text-link text-link-light" type="button" onClick={() => showToast("Our story page is coming soon")}>Read our story <ArrowIcon /></button></div></section>

      <footer id="contact" className="site-footer"><div className="footer-grid"><div className="footer-brand"><p className="footer-logo">A &amp; B</p><p>Flower shop</p><span>Fresh flowers for every kind of day.</span></div><div><p className="footer-heading">Visit</p><p>171 Bleecker Street<br />New York, NY 10014<br /><br />Mon–Sat 9am–8pm<br />Sun 10am–6pm</p></div><div><p className="footer-heading">Say hello</p><a href="tel:+12126757335">(212) 675-7335</a><a href="mailto:hello@abflowershop.com">hello@abflowershop.com</a><a href="#about">Instagram ↗</a></div><div className="newsletter"><p className="footer-heading">Get the good stuff</p><p>Seasonal stems, new arrangements, and a little sunshine in your inbox.</p>{subscribed ? <p className="newsletter-success">You’re on the list. See you in bloom!</p> : <form onSubmit={submitNewsletter}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" /><button type="submit" aria-label="Subscribe"><ArrowIcon /></button></form>}</div></div><div className="footer-bottom"><span>© 2026 A&amp;B Flower Shop</span><span>Made with care in NYC</span></div></footer>

      {toast && <div className="toast" role="status">{toast}</div>}
      {cartOpen && <div className="cart-overlay" role="presentation" onClick={() => setCartOpen(false)}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}><div className="cart-drawer-head"><div><p className="eyebrow">Your bunch</p><h2 id="cart-title">Shopping cart</h2></div><button type="button" onClick={() => setCartOpen(false)} aria-label="Close shopping cart">×</button></div>{cartCount > 0 ? <><div className="cart-item"><Image src={cartItem.image} alt={cartItem.name} width={72} height={72} /><div><strong>{cartItem.name}</strong><p>One hand-arranged bouquet</p><span>{cartItem.price}</span></div><b>× {cartCount}</b></div><div className="cart-total"><span>Estimated total</span><strong>${(cartCount * Number(cartItem.price.replace("$", ""))).toFixed(2)}</strong></div><button type="button" className="button button-primary checkout-button" onClick={() => showToast("Checkout is coming soon")}>Continue to checkout <ArrowIcon /></button></> : <div className="cart-empty"><BloomIcon /><p>Your cart is waiting for something beautiful.</p><button type="button" className="text-link" onClick={() => { setCartOpen(false); scrollTo("flowers"); }}>Shop best sellers <ArrowIcon /></button></div>}</aside></div>}
    </main>
  );
}
