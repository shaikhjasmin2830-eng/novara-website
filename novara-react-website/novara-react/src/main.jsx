import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, ShoppingBag, Plus, Instagram, ArrowRight } from 'lucide-react';
import './style.css';

const products = [
  { id: 1, name: 'Sculpted Ceramic Vase', category: 'HOME OBJECTS', price: '₹2,490', image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'Everyday Carry Tote', category: 'ACCESSORIES', price: '₹1,890', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Soft Form Table Lamp', category: 'HOME OBJECTS', price: '₹3,750', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Weekend Travel Kit', category: 'LIFESTYLE', price: '₹2,250', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState('');
  const addToCart = (product) => {
    setCart(items => [...items, product]);
    setNotice(`${product.name} added to your bag`);
    window.setTimeout(() => setNotice(''), 2400);
  };
  return <>
    <div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹2,999</div>
    <header className="header">
      <button className="mobile-menu icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <a className="logo" href="#home">NOVARA<span>®</span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#shop" onClick={() => setMenuOpen(false)}>SHOP</a><a href="#story" onClick={() => setMenuOpen(false)}>OUR STORY</a><a href="#journal" onClick={() => setMenuOpen(false)}>JOURNAL</a>
      </nav>
      <button className="bag" onClick={() => setNotice(`Your bag has ${cart.length} item${cart.length === 1 ? '' : 's'}`)}><ShoppingBag size={17}/> BAG <span>({cart.length})</span></button>
    </header>

    <main id="home">
      <section className="hero">
        <img className="hero-img" src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90" alt="Warm, minimal modern living space" />
        <div className="hero-shade" />
        <div className="hero-content"><p className="eyebrow light">DESIGNED FOR THE EVERYDAY</p><h1>Make room<br/>for <em>beautiful.</em></h1><p className="hero-copy">Thoughtful objects. Considered details.<br/>A little more meaning in the everyday.</p><a className="light-link" href="#shop">EXPLORE THE COLLECTION <ArrowUpRight size={16}/></a></div>
        <span className="hero-index">01 — 04</span>
      </section>

      <section className="intro" id="story"><p className="eyebrow">A SLOWER KIND OF STYLE</p><h2>Less, but with<br/><em>more intention.</em></h2><p>We believe the things we live with should feel as good as they look. NOVARA brings together useful, lasting pieces made to find their place in your everyday rituals.</p><a className="text-link" href="#journal">GET TO KNOW US <ArrowUpRight size={15}/></a></section>

      <section className="shop-section" id="shop"><div className="section-head"><div><p className="eyebrow">THE NOVARA EDIT</p><h2>Objects to <em>keep.</em></h2></div><a className="text-link" href="#shop">VIEW ALL <ArrowUpRight size={15}/></a></div>
        <div className="product-grid">{products.map(product => <article className="product" key={product.id}><div className="product-image"><img src={product.image} alt={product.name}/><button className="add-btn" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}><Plus size={19}/></button></div><div className="product-meta"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3></div><span>{product.price}</span></div></article>)}</div>
      </section>

      <section className="feature" id="journal"><div className="feature-image"><img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85" alt="Calm, curated home interior"/></div><div className="feature-copy"><p className="eyebrow">THE ART OF EVERYDAY</p><h2>Good design<br/>lives in the<br/><em>little things.</em></h2><p>From the first coffee to the last page, discover pieces that make ordinary moments feel considered.</p><a className="dark-button" href="#shop">DISCOVER NOVARA <ArrowRight size={16}/></a></div></section>
      <section className="newsletter"><p className="eyebrow">A NOTE FROM US</p><h2>Good things, <em>occasionally.</em></h2><p>New arrivals, thoughtful ideas and stories worth sharing.</p><form onSubmit={e => {e.preventDefault(); setNotice('Thank you for subscribing!');}}><input type="email" placeholder="Your email address" required/><button aria-label="Subscribe"><ArrowUpRight/></button></form></section>
    </main>
    <footer><a className="logo footer-logo" href="#home">NOVARA<span>®</span></a><p>Thoughtful living, every day.</p><div className="footer-bottom"><span>© 2026 NOVARA STUDIO</span><span>MADE WITH INTENTION</span><a href="#home"><Instagram size={17}/> INSTAGRAM</a></div></footer>
    {notice && <div className="toast">{notice}</div>}
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
