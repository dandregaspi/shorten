// pages/resources.js
//
// Route: /resources
//
// Three sections matching the footer anchors: Blog, Developers, Support.
// Dummy data throughout — replace with real content or CMS data.

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Dummy blog posts
const BLOG_POSTS = [
  {
    id:       1,
    date:     'March 15, 2025',
    tag:      'Tips',
    title:    '5 ways branded short links boost your click-through rate',
    excerpt:  'Generic short links get ignored. Branded links that include your domain name build instant trust and can increase CTR by up to 34%.',
  },
  {
    id:       2,
    date:     'February 28, 2025',
    tag:      'Product',
    title:    "Introducing real-time analytics: see who's clicking your links",
    excerpt:  "Our new analytics dashboard shows you clicks, locations, devices, and referrers — updated every 30 seconds.",
  },
  {
    id:       3,
    date:     'January 10, 2025',
    tag:      'Guide',
    title:    'How to use UTM parameters with Shortly for campaign tracking',
    excerpt:  'Combine Shortly short links with UTM parameters to get granular Google Analytics data on every marketing campaign you run.',
  },
];

// Dummy API docs sections
const API_SECTIONS = [
  {
    id:       1,
    method:   'POST',
    endpoint: '/create',
    title:    'Create a short link',
    desc:     'Shorten any URL. Accepts an optional custom alias and expiration date.',
  },
  {
    id:       2,
    method:   'GET',
    endpoint: '/alias/{domain}/{alias}',
    title:    'Retrieve link info',
    desc:     'Fetch metadata for an existing short link including creation date and click count.',
  },
  {
    id:       3,
    method:   'PATCH',
    endpoint: '/alias/{domain}/{alias}',
    title:    'Update a short link',
    desc:     'Change the destination URL, alias, tags, or expiry of an existing link.',
  },
  {
    id:       4,
    method:   'DELETE',
    endpoint: '/alias/{domain}/{alias}',
    title:    'Delete a short link',
    desc:     'Permanently remove a short link. This action cannot be undone.',
  },
];

// HTTP method badge colours
const METHOD_COLORS = {
  POST:   { bg: '#d1fae5', color: '#065f46' },
  GET:    { bg: '#dbeafe', color: '#1e3a8a' },
  PATCH:  { bg: '#fef3c7', color: '#92400e' },
  DELETE: { bg: '#fee2e2', color: '#991b1b' },
};

export default function Resources() {
  return (
    <>
      <Navbar />

      <main>
        <div className="page">

          {/* Page hero */}
          <div className="page__hero">
            <h1 className="page__title">Resources</h1>
            <p className="page__subtitle">
              Guides, developer docs, and support articles to help you get the
              most out of Shortly.
            </p>
          </div>

          {/* ── BLOG ──────────────────────────────────────────────────── */}
          <section id="blog" style={{ marginBottom: '5rem' }}>
            <h2
              className="page__title"
              style={{ fontSize: '1.8rem', marginBottom: '2rem' }}
            >
              Blog
            </h2>

            <div className="page__grid">
              {BLOG_POSTS.map(post => (
                <div className="page-card" key={post.id}>
                  {/* Tag + date */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        background: 'var(--cyan)',
                        color: '#fff',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.6rem',
                        borderRadius: 4,
                      }}
                    >
                      {post.tag}
                    </span>
                    <span style={{ color: 'var(--gray-500)', fontSize: '0.85rem' }}>
                      {post.date}
                    </span>
                  </div>

                  <h3 className="page-card__title">{post.title}</h3>
                  <p className="page-card__text">{post.excerpt}</p>

                  <a
                    href="#"
                    style={{
                      display: 'inline-block',
                      marginTop: '1rem',
                      color: 'var(--cyan)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    Read more →
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* ── DEVELOPERS ────────────────────────────────────────────── */}
          <section id="developers" style={{ marginBottom: '5rem' }}>
            <h2
              className="page__title"
              style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}
            >
              Developer API
            </h2>
            <p
              className="page__subtitle"
              style={{ textAlign: 'left', marginBottom: '2rem' }}
            >
              Integrate link shortening directly into your application.
              Base URL: <code style={{ background: '#f5f6fa', padding: '0.1rem 0.4rem', borderRadius: 4 }}>https://api.tinyurl.com</code>
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              {API_SECTIONS.map(section => {
                const colors = METHOD_COLORS[section.method];
                return (
                  <div className="page-card" key={section.id} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                    {/* Method badge */}
                    <span
                      style={{
                        background: colors.bg,
                        color: colors.color,
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        padding: '0.3rem 0.6rem',
                        borderRadius: 4,
                        flexShrink: 0,
                        marginTop: '0.2rem',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {section.method}
                    </span>

                    <div>
                      <code style={{ fontSize: '0.9rem', color: 'var(--gray-900)', display: 'block', marginBottom: '0.4rem' }}>
                        {section.endpoint}
                      </code>
                      <p style={{ fontWeight: 700, marginBottom: '0.3rem' }}>
                        {section.title}
                      </p>
                      <p className="page-card__text">{section.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '2rem' }}>
              <a
                href="https://tinyurl.com/app/dev"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan"
                style={{ display: 'inline-block' }}
              >
                Full API docs →
              </a>
            </div>
          </section>

          {/* ── SUPPORT ───────────────────────────────────────────────── */}
          <section id="support" style={{ paddingBottom: '4rem' }}>
            <h2
              className="page__title"
              style={{ fontSize: '1.8rem', marginBottom: '2rem' }}
            >
              Support
            </h2>

            <div className="page__grid">
              {[
                {
                  icon:  '💬',
                  title: 'Live Chat',
                  text:  'Chat with our support team in real time. Available Monday–Friday, 9 am–6 pm EST.',
                },
                {
                  icon:  '📧',
                  title: 'Email Support',
                  text:  'Send us an email at support@shortly.io and we will get back to you within 24 hours.',
                },
                {
                  icon:  '📖',
                  title: 'Help Centre',
                  text:  'Browse our library of step-by-step guides, FAQs, and video tutorials.',
                },
              ].map(card => (
                <div className="page-card" key={card.title}>
                  <div className="page-card__icon">{card.icon}</div>
                  <h3 className="page-card__title">{card.title}</h3>
                  <p className="page-card__text">{card.text}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}
