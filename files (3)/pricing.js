// pages/pricing.js
//
// Route: /pricing
//
// Three-tier pricing page with a featured (highlighted) middle card.
// Dummy data only — update PLANS to reflect your real pricing.

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Dummy pricing tiers — update prices, features, and CTA text as needed
const PLANS = [
  {
    id:       'free',
    plan:     'Free',
    price:    '$0',
    period:   'forever',
    featured: false,
    features: [
      '1,000 short links / month',
      'Basic click analytics',
      'Standard tinyurl.com domain',
      'API access (100 req/day)',
    ],
    cta: 'Get Started — Free',
  },
  {
    id:       'pro',
    plan:     'Pro',
    price:    '$9',
    period:   'per month',
    featured: true,  // highlighted card
    features: [
      'Unlimited short links',
      'Advanced analytics dashboard',
      '1 custom branded domain',
      'Password-protected links',
      'Link expiration dates',
      'API access (10,000 req/day)',
      'Priority email support',
    ],
    cta: 'Start 14-day Free Trial',
  },
  {
    id:       'team',
    plan:     'Team',
    price:    '$29',
    period:   'per month',
    featured: false,
    features: [
      'Everything in Pro',
      'Up to 10 team members',
      '5 custom branded domains',
      'Team analytics reporting',
      'SSO / SAML login',
      'API access (unlimited)',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
  },
];

export default function Pricing() {
  return (
    <>
      <Navbar />

      <main>
        <div className="page">

          {/* Page hero */}
          <div className="page__hero">
            <h1 className="page__title">Simple, transparent pricing</h1>
            <p className="page__subtitle">
              Start for free and scale as you grow. No hidden fees, no
              long-term contracts — cancel or upgrade anytime.
            </p>
          </div>

          {/* Pricing cards */}
          <div className="pricing__grid">
            {PLANS.map(plan => (
              <div
                key={plan.id}
                className={`pricing-card ${plan.featured ? 'pricing-card--featured' : ''}`}
              >
                <p className="pricing-card__plan">{plan.plan}</p>

                <p className="pricing-card__price">{plan.price}</p>
                <p className="pricing-card__period">{plan.period}</p>

                <ul className="pricing-card__features">
                  {plan.features.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <button className="btn-cyan" style={{ width: '100%' }}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* FAQ section (dummy) */}
          <section style={{ marginTop: '6rem', paddingBottom: '4rem' }}>
            <h2
              className="page__title"
              style={{ fontSize: '1.8rem', marginBottom: '2rem', textAlign: 'center' }}
            >
              Frequently asked questions
            </h2>

            {[
              {
                q: 'Can I upgrade or downgrade at any time?',
                a: 'Yes — plan changes take effect immediately. If you upgrade mid-cycle you pay the prorated difference; if you downgrade the new rate applies at your next billing date.',
              },
              {
                q: 'What happens to my links if I cancel?',
                a: 'All your short links remain active. You lose access to advanced analytics and branded domains, but existing links will keep redirecting.',
              },
              {
                q: 'Do you offer a discount for annual billing?',
                a: "Yes — pay annually and get two months free (equivalent to a 17% discount). Toggle 'Annual' on the plan cards to see annual prices.",
              },
              {
                q: 'Is there a student or non-profit discount?',
                a: 'We offer 50% off the Pro plan for verified students and registered non-profits. Contact our support team to apply.',
              },
            ].map(faq => (
              <div
                key={faq.q}
                style={{
                  borderBottom: '1px solid #e8e8f0',
                  padding: '1.5rem 0',
                  maxWidth: '720px',
                  margin: '0 auto',
                }}
              >
                <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{faq.q}</p>
                <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}
