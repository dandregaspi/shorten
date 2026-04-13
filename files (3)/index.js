// pages/index.js
//
// Home page — equivalent of CRA's App.js.
//
// KEY NEXT.JS DIFFERENCES FROM CRA App.js:
//   1. No <div className="app"> wrapper needed; the page IS the root element.
//   2. 'use client' is NOT needed here — Next.js pages/router uses React
//      hooks fine in the pages/ directory without that directive.
//   3. useState / useEffect work exactly the same as in CRA.
//   4. Imports use relative paths from this file's location (pages/).

import { useState, useEffect } from 'react';

import Navbar    from '../components/Navbar';
import Hero      from '../components/Hero';
import Shortener from '../components/Shortener';
import LinkList  from '../components/LinkList';
import Stats     from '../components/Stats';
import Boost     from '../components/Boost';
import Footer    from '../components/Footer';

import { shortenUrl }           from '../utils/api';
import { saveLinks, loadLinks } from '../utils/storage';

export default function Home() {

  // The URL typed into the input field
  const [inputUrl, setInputUrl] = useState('');

  // Validation / API error message shown below the input
  const [error, setError] = useState('');

  // True while the API request is in flight — disables the button + shows spinner
  const [loading, setLoading] = useState(false);

  // Array of { id, original, short } — loaded from localStorage on first render
  // The function form of useState means loadLinks() is called only once (on mount)
  const [links, setLinks] = useState(() => loadLinks());

  // The short URL string that was most recently copied (drives the "Copied!" state)
  const [copiedUrl, setCopiedUrl] = useState('');

  // Persist the links array to localStorage every time it changes
  useEffect(() => {
    saveLinks(links);
  }, [links]);

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleShorten = async () => {
    // Empty-input validation
    if (!inputUrl.trim()) {
      setError('Please add a link');
      return;
    }

    setError('');
    setLoading(true);

    const result = await shortenUrl(inputUrl.trim());

    if (result.success) {
      const newLink = {
        id:       Date.now(),        // unique key for React list rendering
        original: inputUrl.trim(),
        short:    result.shortUrl,
      };
      setLinks(prev => [newLink, ...prev]); // newest link on top
      setInputUrl('');                      // clear input on success
    } else {
      setError(result.error || 'Something went wrong. Please try again.');
    }

    setLoading(false);
  };

  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl).then(() => {
      setCopiedUrl(shortUrl);
      // Reset back to "Copy" label after 2 seconds
      setTimeout(() => setCopiedUrl(''), 2000);
    });
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <>
      {/* Navbar sits outside <main> so it spans the full width */}
      <Navbar />

      <main>
        <Hero />

        {/*
          Shortener + LinkList share the same light-grey background section.
          The shortener-box overlaps the hero above it via position: relative / top: -5rem.
        */}
        <Shortener
          inputUrl={inputUrl}
          setInputUrl={setInputUrl}
          error={error}
          setError={setError}
          loading={loading}
          onShorten={handleShorten}
        />

        <LinkList
          links={links}
          copiedUrl={copiedUrl}
          onCopy={handleCopy}
        />

        <Stats />
        <Boost />
      </main>

      <Footer />
    </>
  );
}
