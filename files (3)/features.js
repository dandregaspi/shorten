// pages/features.js
//
// Route: /features
//
// Reachable via the "Features" link in the Navbar and Footer.
// Uses the shared Navbar and Footer components so the page layout matches
// the rest of the site.
//
// Dummy data is defined locally in FEATURES_DATA — replace with real
// content or fetch it from a CMS / API when you're ready.

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Dummy feature cards — update text and icons to match your real feature set
const FEATURES_DATA = [
  {
    id:    1,
    icon:  '🔗',
    title: 'Link Shortening',
    text:  'Transform any long URL into a clean, shareable short link in seconds. Works with every website and platform.',
  },
  {
    id:    2,
    icon:  '🏷️',
    title: 'Branded Links',
    text:  'Use your own domain to create branded short links that reinforce your identity with every click.',
  },
  {
    id:    3,
    icon:  '📊',
    title: 'Advanced Analytics',
    text:  'Track click counts, geographic data, referral sources, and device types with our real-time dashboard.',
  },
  {
    id:    4,
    icon:  '🎨',
    title: 'Custom Slugs',
    text:  'Choose a memorable custom path for your short links instead of a random string — e.g. shortly.io/launch.',
  },
  {
    id:    5,
    icon:  '🔒',
    title: 'Password Protection',
    text:  'Add a password to any link so only the people you choose can access the destination.',
  },
  {
    id:    6,
    icon:  '⏰',
    title: 'Link Expiration',
    text:  'Set an expiry date on any link. Perfect for promotions, events, and time-sensitive campaigns.',
  },
];

export default function Features() {
  return (
    <>
      <Navbar />

      <main>
        <div className="page">

          {/* Page hero */}
          <div className="page__hero">
            <h1 className="page__title">Everything you need to grow</h1>
            <p className="page__subtitle">
              Shortly gives you powerful link management tools that help you
              build your brand, understand your audience, and drive more clicks.
            </p>
          </div>

          {/* Feature card grid */}
          <div className="page__grid" id="features">
            {FEATURES_DATA.map(feature => (
              <div className="page-card" key={feature.id}>
                <div className="page-card__icon">{feature.icon}</div>
                <h2 className="page-card__title">{feature.title}</h2>
                <p className="page-card__text">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* Section anchors used by footer links */}
          <section id="link-shortening" style={{ marginTop: '5rem' }}>
            <h2 className="page__title" style={{ textAlign: 'left', fontSize: '1.8rem' }}>
              Link Shortening
            </h2>
            <p className="page__subtitle" style={{ textAlign: 'left', marginTop: '1rem' }}>
              Our core feature — paste any URL and get a clean, short link
              instantly. No sign-up required for basic shortening.
            </p>
          </section>

          <section id="branded-links" style={{ marginTop: '4rem' }}>
            <h2 className="page__title" style={{ textAlign: 'left', fontSize: '1.8rem' }}>
              Branded Links
            </h2>
            <p className="page__subtitle" style={{ textAlign: 'left', marginTop: '1rem' }}>
              Connect your custom domain and every short link will carry your
              brand. Build trust and boost click-through rates.
            </p>
          </section>

          <section id="analytics" style={{ marginTop: '4rem', paddingBottom: '4rem' }}>
            <h2 className="page__title" style={{ textAlign: 'left', fontSize: '1.8rem' }}>
              Analytics
            </h2>
            <p className="page__subtitle" style={{ textAlign: 'left', marginTop: '1rem' }}>
              See exactly how your links perform. Real-time data on clicks,
              devices, browsers, locations, and referrers.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}
