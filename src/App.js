import React, { useState } from 'react';
import './App.css';

// Icons as simple SVG components
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 10l4 4 8-8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 12l3 3 5-6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 2l6 3v5c0 4-3 6-6 8-3-2-6-4-6-8V5l6-3z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="7" cy="6" r="3"/>
    <path d="M2 18v-2a4 4 0 014-4h2a4 4 0 014 4v2"/>
    <circle cx="14" cy="6" r="3"/>
    <path d="M16 12a4 4 0 014 4v2"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 10h12m-4-4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Social Icons
const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

// 1. HERO SECTION
function Hero({ onSubmit }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      onSubmit(email);
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="eyebrow">Limited Time Offer - 50% Off</span>
          <h1>
            Stop Struggling. Start <span>Scaling.</span>
          </h1>
          <p className="hero-subtitle">
            The proven system that helped 10,000+ entrepreneurs build profitable businesses
            without burning out or sacrificing their personal lives.
          </p>

          <form className="hero-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Get Free Access <ArrowRightIcon />
              </button>
            </div>
          </form>

          <div className="trust-signals">
            <div className="trust-item">
              <CheckIcon /> No credit card required
            </div>
            <div className="trust-item">
              <ShieldIcon /> 30-day money-back guarantee
            </div>
            <div className="trust-item">
              <UsersIcon /> Join 10,000+ members
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 2. SUCCESS SECTION (Conditional)
function Success({ email }) {
  const deliverables = [
    "Complete 7-Module Video Training ($997 value)",
    "Private Community Access ($297/year value)",
    "Weekly Live Q&A Sessions ($1,200/year value)",
    "Done-For-You Templates & Swipe Files ($497 value)",
    "Bonus: 1-on-1 Strategy Call ($500 value)"
  ];

  return (
    <section className="success-section">
      <div className="container">
        <div className="success-content">
          <div className="success-icon">
            <CheckCircleIcon />
          </div>
          <h2>You're In! Check Your Email</h2>
          <p>
            We've sent your access details to <strong>{email}</strong>.
            Here's what you're getting:
          </p>

          <div className="deliverables">
            {deliverables.map((item, index) => (
              <div className="deliverable-item" key={index}>
                <CheckIcon />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 3. PROBLEM-AGITATE SECTION
function ProblemAgitate() {
  const problems = [
    {
      icon: "😰",
      title: "Overwhelmed & Overworked",
      description: "Working 60+ hours a week but still feeling like you're falling behind. Your to-do list keeps growing.",
      agitation: "Every day that passes, you're trading your health and relationships for diminishing returns."
    },
    {
      icon: "📉",
      title: "Inconsistent Revenue",
      description: "One month you're up, next month you're scrambling. The feast-or-famine cycle is exhausting.",
      agitation: "Without predictable income, you can't plan ahead, hire help, or take a real vacation."
    },
    {
      icon: "🔄",
      title: "Stuck in the Weeds",
      description: "You're so busy working IN your business that you never get to work ON it. No time for strategy.",
      agitation: "Your competitors are building systems while you're still doing everything manually."
    }
  ];

  return (
    <section className="problem-section">
      <div className="container">
        <div className="problem-header">
          <h2>Sound Familiar?</h2>
          <p>These are the exact problems that were keeping me stuck at $5k/month for years.</p>
        </div>

        <div className="problems-grid">
          {problems.map((problem, index) => (
            <div className="problem-card" key={index}>
              <div className="problem-icon">{problem.icon}</div>
              <h3>{problem.title}</h3>
              <p>{problem.description}</p>
              <p className="agitation">{problem.agitation}</p>
            </div>
          ))}
        </div>

        <div className="personal-transition">
          <h3>I've Been Exactly Where You Are</h3>
          <p>
            Three years ago, I was working 70-hour weeks, missing my kids' events,
            and still barely making ends meet. Then I discovered a better way...
          </p>
        </div>
      </div>
    </section>
  );
}

// 4. VALUE STACK SECTION
function ValueStack() {
  const tiers = [
    { name: "Complete Video Training", description: "7 modules, 40+ lessons, lifetime access", value: "$997" },
    { name: "Private Community", description: "Network with 10,000+ entrepreneurs", value: "$297/yr" },
    { name: "Weekly Live Coaching", description: "Get your questions answered in real-time", value: "$1,200/yr" },
    { name: "Templates & Swipe Files", description: "Copy-paste resources to save 100+ hours", value: "$497" }
  ];

  return (
    <section className="value-section">
      <div className="container">
        <div className="value-header">
          <h2>Everything You Get Today</h2>
        </div>

        <div className="value-tiers">
          {tiers.map((tier, index) => (
            <div className="value-tier" key={index}>
              <div className="tier-info">
                <h4>{tier.name}</h4>
                <p>{tier.description}</p>
              </div>
              <span className="tier-value">{tier.value}</span>
            </div>
          ))}
        </div>

        <div className="value-total">
          <p className="total-value">Total Value: <span>$2,991</span></p>
          <p className="your-price">Today Only: <span>$97</span></p>
          <p className="price-note">One-time payment. Lifetime access. No hidden fees.</p>
        </div>
      </div>
    </section>
  );
}

// 5. SOCIAL PROOF SECTION
function SocialProof() {
  const testimonials = [
    {
      result: "From $3k to $47k/month",
      quote: "I was skeptical at first, but within 90 days of implementing the system, I 10x'd my revenue. The frameworks are simple but incredibly powerful. This changed everything for my business.",
      name: "Sarah Mitchell",
      role: "E-commerce Founder",
      initials: "SM"
    },
    {
      result: "Quit my 9-5 in 6 months",
      quote: "The step-by-step approach made it so easy to follow. I went from side hustle to full-time entrepreneur making 3x my corporate salary. Best investment I've ever made.",
      name: "James Chen",
      role: "Digital Agency Owner",
      initials: "JC"
    },
    {
      result: "4-hour workdays, 6-figure income",
      quote: "I finally have the time freedom I always dreamed of. The automation templates alone saved me 20+ hours per week. Now I spend more time with my family than ever before.",
      name: "Maria Rodriguez",
      role: "Online Coach",
      initials: "MR"
    }
  ];

  return (
    <section className="social-proof">
      <div className="container">
        <div className="social-header">
          <h2>Real Results From Real People</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <span className="testimonial-result">{testimonial.result}</span>
              <blockquote>"{testimonial.quote}"</blockquote>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.initials}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 6. TRANSFORMATION SECTION
function Transformation() {
  const stages = [
    {
      number: 1,
      title: "Quick Win",
      description: "Get your first result within 7 days",
      timeframe: "Week 1"
    },
    {
      number: 2,
      title: "Compound",
      description: "Build systems that multiply your efforts",
      timeframe: "Month 1-2"
    },
    {
      number: 3,
      title: "Advantage",
      description: "Outpace competitors with proven strategies",
      timeframe: "Month 3-4"
    },
    {
      number: 4,
      title: "10x Growth",
      description: "Scale to 6-7 figures with confidence",
      timeframe: "Month 5+"
    }
  ];

  return (
    <section className="transformation-section">
      <div className="container">
        <div className="transformation-header">
          <h2>Your Transformation Journey</h2>
          <p>Here's exactly what happens when you join today</p>
        </div>

        <div className="stages-container">
          {stages.map((stage, index) => (
            <div className="stage-card" key={index}>
              <div className="stage-number">{stage.number}</div>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
              <span className="stage-timeframe">{stage.timeframe}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 7. SECONDARY CTA SECTION
function SecondaryCTA({ onSubmit }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      onSubmit(email);
    }
  };

  return (
    <section className="secondary-cta">
      <div className="container">
        <div className="cta-content">
          <div className="avatar-stack">
            <div className="avatar">SM</div>
            <div className="avatar">JC</div>
            <div className="avatar">MR</div>
            <div className="avatar">AK</div>
            <div className="avatar avatar-count">+9,996</div>
          </div>

          <h2>Ready to Transform Your Business?</h2>
          <p>Join 10,000+ entrepreneurs who already took the leap</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group" style={{ margin: '0 auto', justifyContent: 'center' }}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Yes, I Want This! <ArrowRightIcon />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// 8. FOOTER SECTION
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">Growth<span>OS</span></div>
            <p>Helping entrepreneurs build profitable, sustainable businesses since 2019.</p>

            <div className="footer-social" style={{ marginTop: '20px' }}>
              <a href="#twitter" className="social-link" aria-label="Twitter">
                <TwitterIcon />
              </a>
              <a href="#linkedin" className="social-link" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href="#instagram" className="social-link" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div className="footer-nav">
            <div className="footer-nav-group">
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div className="footer-nav-group">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-nav-group">
              <h4>Support</h4>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#community">Community</a></li>
                <li><a href="#webinars">Webinars</a></li>
                <li><a href="#affiliates">Affiliates</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 GrowthOS. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// MAIN APP COMPONENT
function App() {
  const [submitted, setSubmitted] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const handleFormSubmit = (email) => {
    setUserEmail(email);
    setSubmitted(true);
    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      {submitted ? (
        <Success email={userEmail} />
      ) : (
        <Hero onSubmit={handleFormSubmit} />
      )}
      <ProblemAgitate />
      <ValueStack />
      <SocialProof />
      <Transformation />
      {!submitted && <SecondaryCTA onSubmit={handleFormSubmit} />}
      <Footer />
    </div>
  );
}

export default App;
