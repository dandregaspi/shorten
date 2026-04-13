// components/Navbar.js
//
// KEY NEXT.JS DIFFERENCES FROM CRA:
//   - <a href="..."> navigation links are replaced with Next.js <Link>.
//     Link handles client-side routing without a full page reload and
//     automatically prefetches linked pages in the background.
//   - The hamburger icon now uses Next.js <Image> for automatic
//     optimisation (lazy loading, correct sizing, WebP conversion).
//     Width and height props are required by Next/Image.
//
// Usage of <Link>:
//   import Link from 'next/link';
//   <Link href="/features">Features</Link>
//
// The className and styling work identically to the CRA version.
// All CSS classes (navbar, navbar__link, etc.) are defined in globals.css.

import { useState } from 'react';
import Link         from 'next/link';
import Image        from 'next/image';

export default function Navbar() {
  // Controls the mobile dropdown visibility
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(prev => !prev);

  return (
    <header className="navbar">

      {/* Logo — links back to the home page */}
      <div className="navbar__logo">
        <Link href="/">
          {/*
            Next/Image requires explicit width + height.
            These match the logo.svg viewBox dimensions.
            If your logo SVG has different dimensions adjust accordingly.
          */}
          <Image
            src="/images/logo.svg"
            alt="Shortly"
            width={121}
            height={33}
            priority              // load immediately — it's above the fold
          />
        </Link>
      </div>

      {/* Desktop nav links */}
      <nav className="navbar__links" aria-label="Main navigation">
        <Link href="/features"  className="navbar__link">Features</Link>
        <Link href="/pricing"   className="navbar__link">Pricing</Link>
        <Link href="/resources" className="navbar__link">Resources</Link>
      </nav>

      {/* Desktop auth buttons */}
      <div className="navbar__auth">
        <button className="btn-login">Login</button>
        <button className="btn-cyan btn-signup">Sign Up</button>
      </div>

      {/* Hamburger — visible only on mobile via CSS */}
      <button
        className="navbar__hamburger"
        onClick={toggleMenu}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        <Image
          src="/images/hamburger.svg"
          alt="Menu"
          width={36}
          height={36}
        />
      </button>

      {/* Mobile dropdown — toggled by is-open class */}
      <nav
        className={`navbar__mobile ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <Link href="/features"  className="navbar__link" onClick={toggleMenu}>Features</Link>
        <Link href="/pricing"   className="navbar__link" onClick={toggleMenu}>Pricing</Link>
        <Link href="/resources" className="navbar__link" onClick={toggleMenu}>Resources</Link>
        <hr aria-hidden="true" />
        <button className="btn-login">Login</button>
        <button className="btn-cyan btn-signup">Sign Up</button>
      </nav>

    </header>
  );
}
