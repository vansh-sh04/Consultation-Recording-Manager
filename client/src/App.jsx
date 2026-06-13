import React, { useState, useEffect, useRef } from 'react';
import api from './api';

// Reusable SVG Icons for a clean, minimal, luxury feel
const Icons = {
  Gem: () => (
    <svg className="logo-gem" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 5L90 35L90 65L50 95L10 65L10 35L50 5Z" fill="url(#gem-grad)" stroke="#C89B3C" strokeWidth="2" />
      <defs>
        <linearGradient id="gem-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C89B3C" />
          <stop offset="100%" stopColor="#FAF7F2" />
        </linearGradient>
      </defs>
    </svg>
  ),
  Search: (props) => (
    <svg className={`search-icon ${props?.className || ''}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Bell: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  ),
  Calendar: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  User: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  ),
  Sparkles: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"></path>
    </svg>
  ),
  Audio: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
  ),
  TrendUp: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  ),
  TrendDown: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
      <polyline points="17 18 23 18 23 12"></polyline>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  Activity: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  ),
  Folder: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
    </svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  ),
  LogOut: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  ),
  Play: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
  ),
  Pause: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4" height="16"></rect>
      <rect x="14" y="4" width="4" height="16"></rect>
    </svg>
  ),
  Plus: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  )
};


// --- Top-Level Stable React Components ---

function LandingPage({ setCurrentPage }) {
  return (
    <div className="landing-page">
      {/* Nav bar */}
      <header className="landing-nav container">
        <div className="logo-container">
          <Icons.Gem />
          <span>Pundit Ji</span>
        </div>
        <div className="nav-auth">
          <button className="btn btn-secondary" onClick={() => setCurrentPage('login')}>Login</button>
          <button className="btn btn-primary" onClick={() => setCurrentPage('signup')}>Sign Up</button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero container">
        <div className="hero-content">
          <h1 className="hero-title">Transform Spiritual Consultations Into Meaningful Customer Relationships</h1>
          <p className="hero-subtitle">
            Manage consultations, track recommendations, schedule follow-ups, and grow your gemstone business from one powerful platform.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => setCurrentPage('signup')}>Get Started</button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-backdrop"></div>
          <div className="visual-content">
            {/* Luxury Gemstones */}
            <div className="gemstone-display">
              <div className="gem-item">
                <div className="gem-shape gem-ruby"></div>
                <span className="gem-name">Ruby</span>
              </div>
              <div className="gem-item">
                <div className="gem-shape gem-sapphire"></div>
                <span className="gem-name">Sapphire</span>
              </div>
              <div className="gem-item">
                <div className="gem-shape gem-emerald"></div>
                <span className="gem-name">Emerald</span>
              </div>
            </div>

            {/* Consultation Notebook Mockup */}
            <div className="notebook-mockup">
              <h4 style={{ fontSize: '0.8rem', marginBottom: '8px', color: '#C89B3C' }}>Consultation #108</h4>
              <div className="notebook-line"></div>
              <div className="notebook-line"></div>
              <div className="notebook-line"></div>
              <div className="notebook-line"></div>
            </div>

            {/* Dashboard Preview */}
            <div className="dashboard-preview">
              <div className="preview-bar"></div>
              <div className="preview-grid">
                <div className="preview-cell"></div>
                <div className="preview-cell"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="gold-badge">Our System Features</span>
            <h2 className="section-title">Designed for Spiritual Professionals</h2>
            <p className="section-subtitle">Pundit Ji provides dedicated workflows specifically aligned with the spiritual product sales and consultation framework.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrap">
                <Icons.Audio />
              </div>
              <h3 className="feature-title">Consultation Recording</h3>
              <p className="feature-desc">Store customer consultation notes and recordings securely in a unified CRM. Access playback instantly.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap">
                <Icons.Sparkles />
              </div>
              <h3 className="feature-title">Product Recommendations</h3>
              <p className="feature-desc">Recommend gemstones, bracelets, and spiritual products tailored to birth chart planetary alignments.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap">
                <Icons.Calendar />
              </div>
              <h3 className="feature-title">Follow-Up Tracking</h3>
              <p className="feature-desc">Never miss a customer follow-up. Keep tabs on energized product delivery, ring fitting updates, and wellness reviews.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function LoginPage({ setCurrentPage, setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await api.login(email, password);
      setUser(data.user);
      setCurrentPage('dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please verify credentials.');
    }
  };

  return (
    <div className="split-screen">
      <div className="split-left">
        <div className="logo-container split-left-header" onClick={() => setCurrentPage('landing')} style={{cursor: 'pointer'}}>
          <Icons.Gem />
          <span style={{fontWeight: 700}}>Pundit Ji</span>
        </div>
        <div className="split-left-watermark">ॐ</div>
        <div className="split-left-visual">
          <div className="quote-card">
            <p className="quote-text">"Every consultation begins a journey."</p>
          </div>
        </div>
      </div>

      <div className="split-right">
        <div className="auth-card">
          <div className="auth-header">
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">Sign in to resume customer spiritual consultations</p>
          </div>

          {error && <div className="alert-banner error">{error}</div>}

          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="name@punditji.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              Login
            </button>
          </form>

          <p className="auth-bottom-link">
            Don't have an account?{' '}
            <a href="#signup" className="form-link" onClick={() => setCurrentPage('signup')}>
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

function SignUpPage({ setCurrentPage, setUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (phone) {
      const phoneRegex = /^\+?[0-9\s\-]{8,20}$/;
      if (!phoneRegex.test(phone)) {
        setError("Please enter a valid phone number.");
        return;
      }
    }

    if (!acceptTerms) {
      setError("Please accept the terms and conditions.");
      return;
    }

    try {
      const data = await api.register(name, email, phone, password);
      setUser(data.user);
      setCurrentPage('dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    }
  };

  return (
    <div className="split-screen">
      <div className="split-left">
        <div className="logo-container split-left-header" onClick={() => setCurrentPage('landing')} style={{cursor: 'pointer'}}>
          <Icons.Gem />
          <span style={{fontWeight: 700}}>Pundit Ji</span>
        </div>
        <div className="split-left-watermark">ॐ</div>
        <div className="split-left-visual">
          <div className="quote-card">
            <p className="quote-text">"Purity in intention yields wisdom in guidance."</p>
          </div>
        </div>
      </div>

      <div className="split-right">
        <div className="auth-card" style={{ maxWidth: '480px' }}>
          <div className="auth-header" style={{ marginBottom: '20px' }}>
            <h2 className="auth-title">Create Onboarding Profile</h2>
            <p className="auth-subtitle">Register as a certified consultant for Pandit Ji products</p>
          </div>

          {error && <div className="alert-banner error" style={{padding: '8px 12px', marginBottom: '16px'}}>{error}</div>}

          <form onSubmit={handleSignupSubmit}>
            <div className="form-group" style={{ marginBottom: '12px' }}>
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Acharya Rajan Kumar"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '12px' }}>
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="name@punditji.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '12px' }}>
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                className="form-input"
                placeholder="+91 99999 88888"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '12px' }}>
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                id="acceptTerms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                required
                style={{ width: 'auto', cursor: 'pointer' }}
              />
              <label htmlFor="acceptTerms" style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', cursor: 'pointer' }}>
                I accept the terms and conditions
              </label>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              Create Account
            </button>
          </form>

          <p className="auth-bottom-link" style={{ marginTop: '20px' }}>
            Already have an account?{' '}
            <a href="#login" className="form-link" onClick={() => setCurrentPage('login')}>
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

function SettingsTab({ user, setUser }) {
  const [settingsName, setSettingsName] = useState(user?.name || '');
  const [settingsError, setSettingsError] = useState('');
  const [settingsSuccess, setSettingsSuccess] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSettingsError('');
    setSettingsSuccess('');
    setIsSaving(true);

    try {
      const data = await api.updateProfile(settingsName);
      if (data.success) {
        const updatedUser = { ...user, name: settingsName };
        setUser(updatedUser);
        localStorage.setItem('pundit_ji_user', JSON.stringify(updatedUser));
        setSettingsSuccess('Profile name updated successfully!');
      }
    } catch (err) {
      setSettingsError(err.message || 'Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="luxury-card" style={{ maxWidth: '600px' }}>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid var(--color-border)' }}>
        Profile Settings
      </h3>

      {settingsError && <div className="alert-banner error" style={{padding: '8px 12px', marginBottom: '16px'}}>{settingsError}</div>}
      {settingsSuccess && <div className="alert-banner success" style={{padding: '8px 12px', marginBottom: '16px'}}>{settingsSuccess}</div>}

      <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label className="form-label">Consultant Name</label>
          <input 
            type="text" 
            className="form-input" 
            value={settingsName} 
            onChange={(e) => setSettingsName(e.target.value)} 
            required 
          />
        </div>
        <div>
          <label className="form-label">Email Address</label>
          <input 
            type="email" 
            className="form-input" 
            value={user?.email || 'consultant@punditji.com'} 
            readOnly 
            disabled 
            style={{ opacity: 0.6, cursor: 'not-allowed' }} 
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  );
}

function CustomerDetailView({
  customer,
  consultations,
  followups,
  recommendations,
  onBack,
  onNewConsultation,
  onCustomerUpdated,
  onToggleFollowupStatus,
  onPlaySync
}) {
  const [isEditingCustomerDetail, setIsEditingCustomerDetail] = useState(false);
  const [editCustName, setEditCustName] = useState(customer.name);
  const [editCustEmail, setEditCustEmail] = useState(customer.email);
  const [editCustPhone, setEditCustPhone] = useState(customer.phone || '');
  const [editCustNotes, setEditCustNotes] = useState(customer.notes || '');
  const [custConsultationSearchQuery, setCustConsultationSearchQuery] = useState('');
  const [editCustRecommendations, setEditCustRecommendations] = useState(customer.recommendations || '');
  const [isSavingRecommendations, setIsSavingRecommendations] = useState(false);

  // Sync state if customer changes
  useEffect(() => {
    setEditCustName(customer.name);
    setEditCustEmail(customer.email);
    setEditCustPhone(customer.phone || '');
    setEditCustNotes(customer.notes || '');
    setEditCustRecommendations(customer.recommendations || '');
    setCustConsultationSearchQuery('');
    setIsEditingCustomerDetail(false);
  }, [customer]);

  // Filter consultations for this customer
  const customerConsultations = consultations.filter(c => c.customer_id === customer.id);
  
  // Filter followups for this customer
  const customerFollowups = followups.filter(f => {
    const con = consultations.find(c => c.id === f.consultation_id);
    return con && con.customer_id === customer.id;
  });

  // Filter recommendations for this customer
  const customerRecommendations = recommendations.filter(r => {
    const con = consultations.find(c => c.id === r.consultation_id);
    return con && con.customer_id === customer.id;
  });

  // Handle search query for consultations inside the card
  const filteredCustConsultations = customerConsultations.filter(c => 
    c.concern?.toLowerCase().includes(custConsultationSearchQuery.toLowerCase()) ||
    c.date?.includes(custConsultationSearchQuery)
  );

  // Stats calculations
  const totalConsultationsCount = customerConsultations.length;
  const pendingFollowupsCount = customerFollowups.filter(f => f.status === 'Pending').length;
  const lastVisitDate = customerConsultations.length > 0 
    ? customerConsultations.reduce((latest, current) => {
        return new Date(current.date) > new Date(latest.date) ? current : latest;
      }).date
    : 'No visits yet';

  // Format Onboarding Date
  const onboardingDateStr = new Date(customer.created_at).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const handleSaveCustomerDetails = async (e) => {
    e.preventDefault();
    try {
      const updated = await api.updateCustomer(customer.id, {
        name: editCustName,
        email: editCustEmail,
        phone: editCustPhone,
        notes: editCustNotes,
        recommendations: customer.recommendations || ''
      });
      setIsEditingCustomerDetail(false);
      onCustomerUpdated(updated);
    } catch (err) {
      alert(err.message || 'Failed to update customer details.');
    }
  };

    const handleSaveRecommendations = async (e) => {
    e.preventDefault();
    setIsSavingRecommendations(true);
    try {
      const updated = await api.updateCustomer(customer.id, {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        notes: customer.notes,
        recommendations: editCustRecommendations
      });
      onCustomerUpdated(updated);
      alert('Recommendations saved successfully!');
    } catch (err) {
      alert(err.message || 'Failed to save recommendations.');
    } finally {
      setIsSavingRecommendations(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* Back Button on its own line */}
      <div style={{ alignSelf: 'flex-start' }}>
        <button 
          className="btn btn-secondary btn-sm" 
          style={{ padding: '6px 12px' }}
          onClick={onBack}
        >
          &larr; Back to Database
        </button>
      </div>

      {/* Detail Header area starts on the next line */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="avatar" style={{ width: '48px', height: '48px', fontSize: '1.2rem' }}>
            {customer.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{customer.name}</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-light)' }}>Customer since {onboardingDateStr}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            className="btn btn-secondary" 
            onClick={() => setIsEditingCustomerDetail(!isEditingCustomerDetail)}
          >
            {isEditingCustomerDetail ? 'Cancel Edit' : 'Edit'}
          </button>
          <button 
            className="btn btn-primary" 
            onClick={onNewConsultation}
          >
            + New consultation
          </button>
        </div>
      </div>

      {/* Stats Row Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        <div className="metric-card" style={{ padding: '16px 20px' }}>
          <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-text)' }}>{totalConsultationsCount}</span>
          <span style={{ fontSize: '0.82rem', color: 'var(--color-text-light)', marginTop: '4px' }}>Total consultations</span>
        </div>
        <div className="metric-card" style={{ padding: '16px 20px' }}>
          <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-accent-gold)' }}>{pendingFollowupsCount}</span>
          <span style={{ fontSize: '0.82rem', color: 'var(--color-text-light)', marginTop: '4px' }}>Pending follow-ups</span>
        </div>
        <div className="metric-card" style={{ padding: '16px 20px' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-text)' }}>
            {lastVisitDate !== 'No visits yet' 
              ? new Date(lastVisitDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
              : 'No visits'
            }
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--color-text-light)', marginTop: '8px' }}>Last visit</span>
        </div>
      </div>

      {/* Contact Info and Inline Edit */}
      <div className="luxury-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--color-border)', paddingBottom: '10px' }}>
          <Icons.User /> Contact info
        </h3>
        
        {isEditingCustomerDetail ? (
          <form onSubmit={handleSaveCustomerDetails} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="form-label">Customer Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editCustName} 
                  onChange={(e) => setEditCustName(e.target.value)} 
                  required 
                />
              </div>
              <div>
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-input" 
                  value={editCustEmail} 
                  onChange={(e) => setEditCustEmail(e.target.value)} 
                  required 
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
              <div>
                <label className="form-label">Phone Number</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editCustPhone} 
                  onChange={(e) => setEditCustPhone(e.target.value)} 
                />
              </div>
            </div>
            <div>
              <label className="form-label">General Profile Notes</label>
              <textarea 
                className="form-input" 
                rows="3" 
                value={editCustNotes} 
                onChange={(e) => setEditCustNotes(e.target.value)}
                placeholder="Preferences, planetary gemstone sensitivities, etc..."
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              Save Changes
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', display: 'block' }}>Phone</span>
                <strong style={{ fontSize: '1.05rem', color: 'var(--color-text)' }}>{customer.phone || 'N/A'}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', display: 'block' }}>Email</span>
                <strong style={{ fontSize: '1.05rem', color: 'var(--color-text)' }}>{customer.email}</strong>
              </div>
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>Notes</span>
              <div style={{ padding: '12px 16px', backgroundColor: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', color: 'var(--color-text-light)' }}>
                {customer.notes || 'No profile notes recorded. Click "Edit" to add details.'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Consultation History Card */}
      <div className="table-card">
        <div className="table-header">
          <h3 className="table-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Icons.Audio /> All consultations
          </h3>
          <div className="header-search" style={{ width: '220px' }}>
            <Icons.Search />
            <input
              type="text"
              className="search-input"
              placeholder="Search sessions..."
              value={custConsultationSearchQuery}
              onChange={(e) => setCustConsultationSearchQuery(e.target.value)}
              style={{ padding: '6px 12px 6px 36px', fontSize: '0.85rem' }}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {filteredCustConsultations.map((c) => (
            <div 
              key={c.id} 
              className="calendar-item" 
              style={{ 
                margin: '12px 24px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                cursor: c.recording_url ? 'pointer' : 'default',
                backgroundColor: 'var(--color-background)',
                transition: 'background-color var(--transition-fast)'
              }}
              onClick={() => {
                if (c.recording_url) {
                  onPlaySync(c);
                }
              }}
            >
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', minWidth: '90px' }}>
                  {new Date(c.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <strong style={{ fontSize: '0.95rem' }}>{c.concern}</strong>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <span className={'status-badge ' + c.status.toLowerCase().split(' ').join('-')}>
                  {c.status}
                </span>
                {c.recording_url && <span style={{ color: 'var(--color-accent-gold)', fontSize: '1.2rem' }}>&rsaquo;</span>}
              </div>
            </div>
          ))}
          {filteredCustConsultations.length === 0 && (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No consultations found.
            </div>
          )}
        </div>
      </div>

      {/* Recommendations Given Card */}
      <div className="widget-card">
        <h3 className="widget-title" style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Icons.Sparkles /> Recommendations Given</span>
        </h3>
        <form onSubmit={handleSaveRecommendations} style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <textarea
            className="form-input"
            rows="4"
            placeholder="Recommendations details..."
            value={editCustRecommendations}
            onChange={(e) => setEditCustRecommendations(e.target.value)}
          ></textarea>
          <button 
            type="submit" 
            className="btn btn-primary btn-sm" 
            style={{ alignSelf: 'flex-start' }}
            disabled={isSavingRecommendations}
          >
            {isSavingRecommendations ? 'Saving...' : 'Save Recommendations'}
          </button>
        </form>
      </div>


    </div>
  );
}

// --- STEP 1: New Consultation Form Component ---
function NewConsultationForm({ customers, preselectedCustomerId, onCancel, onSubmitSuccess }) {
  const [selectedCustomerId, setSelectedCustomerId] = useState(preselectedCustomerId || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [newCustName, setNewCustName] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }));
  const [concern, setConcern] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('Pending');
  const [newRecsText, setNewRecsText] = useState('');
  
  // Recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [liveTranscript, setLiveTranscript] = useState('');
  
  // Upload states
  const [uploadedBase64, setUploadedBase64] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerIntervalRef = useRef(null);
  const dropdownRef = useRef(null);
  const canvasRef = useRef(null);
  const recognitionRef = useRef(null);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (preselectedCustomerId) {
      const p = customers.find(c => c.id === preselectedCustomerId);
      if (p) {
        setSelectedCustomerId(p.id);
        setSearchQuery(p.name);
      }
    }
  }, [preselectedCustomerId, customers]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Waveform visualization animation
  useEffect(() => {
    if (isRecording) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let animationFrameId;

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#C89B3C';
        const barWidth = 4;
        const gap = 2;
        const numBars = Math.floor(canvas.width / (barWidth + gap));
        
        for (let i = 0; i < numBars; i++) {
          const height = Math.random() * (canvas.height - 10) + 5;
          const x = i * (barWidth + gap);
          const y = (canvas.height - height) / 2;
          ctx.fillRect(x, y, barWidth, height);
        }
        animationFrameId = requestAnimationFrame(draw);
      };
      
      draw();
      return () => cancelAnimationFrame(animationFrameId);
    }
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
          const base64data = reader.result.split(',')[1];
          setUploadedBase64(base64data);
          setUploadedFileName('recorded_live_audio.wav');
        };
      };

      // Set up built-in browser Speech Recognition
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';

        let finalTranscript = '';
        rec.onresult = (event) => {
          let interimTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript + ' ';
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }
          setLiveTranscript(finalTranscript + interimTranscript);
        };

        rec.onerror = (e) => {
          console.error("Speech recognition error:", e);
        };

        rec.start();
        recognitionRef.current = rec;
      }

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      setLiveTranscript(''); // reset live transcript
      timerIntervalRef.current = setInterval(() => {
        setRecordingSeconds(p => p + 1);
      }, 1000);
    } catch (err) {
      alert("Microphone access is required to record audio.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerIntervalRef.current);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setUploadedBase64(reader.result.split(',')[1]);
      setAudioBlob(null);
      setAudioUrl('');
    };
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const performSubmit = async () => {
      try {
        let finalCustId = selectedCustomerId;
        if (selectedCustomerId === 'new') {
          if (!newCustName || !newCustEmail) {
            throw new Error("Customer name and email are required.");
          }
          const created = await api.createCustomer({
            name: newCustName,
            email: newCustEmail,
            phone: newCustPhone
          });
          finalCustId = created.id;
        }

        if (!finalCustId) {
          throw new Error("Please select or create a customer first.");
        }

        const durationSecs = audioBlob ? recordingSeconds : (uploadedBase64 ? 30 : 0);
        
        // Helper to split transcript into sentence-level chunks with timestamps
        const generateSegments = (text, totalDuration) => {
          if (!text || !text.trim()) return [];
          const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
          const cleaned = sentences.map(s => s.trim()).filter(s => s.length > 0);
          if (cleaned.length === 0) return [];
          
          const durationPerSentence = totalDuration / cleaned.length;
          return cleaned.map((sentence, idx) => ({
            start: Number((idx * durationPerSentence).toFixed(1)),
            end: Number(((idx + 1) * durationPerSentence).toFixed(1)),
            text: sentence
          }));
        };

        const segments = generateSegments(liveTranscript, durationSecs);

        await onSubmitSuccess({
          customer_id: Number(finalCustId),
          date: `${date} ${time}`,
          concern,
          status: status,
          recording_audio: uploadedBase64 || '',
          duration_seconds: durationSecs,
          transcript_text: liveTranscript,
          transcript_segments: segments,
          notes,
          recommendations: newRecsText
        });
      } catch (err) {
        setError(err.message || "Failed to save consultation.");
        setIsSubmitting(false);
      }
    };
    performSubmit();
  };

  return (
    <div className="luxury-card" style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '16px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text)' }}>Step 1 — New Consultation form</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>Cancel</button>
      </div>

      {error && <div className="alert-banner error" style={{ padding: '12px', borderRadius: 'var(--radius-sm)' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Customer Select Card */}
        <div style={{ padding: '20px', background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--color-text)' }}>
            <Icons.User /> Customer
          </h4>
          
          {selectedCustomerId ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
              <div>
                <strong style={{ fontSize: '1rem', color: 'var(--color-accent-gold)' }}>
                  {selectedCustomerId === 'new' ? `New: ${newCustName || searchQuery}` : customers.find(c => c.id === selectedCustomerId)?.name}
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', display: 'block', marginTop: '2px' }}>
                  {selectedCustomerId === 'new' ? `${newCustEmail || 'No email yet'} • ${newCustPhone || 'No phone'}` : customers.find(c => c.id === selectedCustomerId)?.email}
                </span>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSelectedCustomerId(''); setSearchQuery(''); }}>Change</button>
            </div>
          ) : (
            <div style={{ position: 'relative' }}>
              <label className="form-label">Search existing or type to create new</label>
              <input
                type="text"
                className="form-input"
                placeholder="Search existing customer by name..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setShowDropdown(true); }}
                onFocus={() => setShowDropdown(true)}
              />
              {showDropdown && (
                <div ref={dropdownRef} className="autocomplete-dropdown" style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10, background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', maxHeight: '200px', overflowY: 'auto', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                  {filteredCustomers.map(cust => (
                    <div
                      key={cust.id}
                      className="autocomplete-item"
                      style={{ padding: '10px 16px', cursor: 'pointer', borderBottom: '1px solid var(--color-border)' }}
                      onClick={() => { setSelectedCustomerId(cust.id); setShowDropdown(false); }}
                    >
                      <strong style={{ display: 'block' }}>{cust.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{cust.email} • {cust.phone || 'No phone'}</span>
                    </div>
                  ))}
                  {searchQuery.trim().length > 0 && (
                    <div
                      className="autocomplete-item"
                      style={{ padding: '12px 16px', cursor: 'pointer', color: 'var(--color-accent-gold)', fontWeight: 600 }}
                      onClick={() => {
                        setSelectedCustomerId('new');
                        setNewCustName(searchQuery);
                        setShowDropdown(false);
                      }}
                    >
                      + Create "{searchQuery}" as new customer
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {selectedCustomerId === 'new' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
              <div>
                <label className="form-label">Customer Name</label>
                <input type="text" className="form-input" value={newCustName} onChange={(e) => setNewCustName(e.target.value)} required />
              </div>
              <div>
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" value={newCustEmail} onChange={(e) => setNewCustEmail(e.target.value)} required />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Phone Number (Optional)</label>
                <input type="text" className="form-input" value={newCustPhone} onChange={(e) => setNewCustPhone(e.target.value)} />
              </div>
            </div>
          )}
        </div>

        {/* Basic Details Card */}
        <div style={{ padding: '20px', background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--color-text)' }}>
            <Icons.Calendar /> Basic details
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>
            <div>
              <label className="form-label">Time</label>
              <input type="time" className="form-input" value={time} onChange={(e) => setTime(e.target.value)} required />
            </div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label className="form-label">Concern / reason for consultation</label>
            <input type="text" className="form-input" placeholder="Weak Jupiter, Career obstacles..." value={concern} onChange={(e) => setConcern(e.target.value)} required />
          </div>
          <div>
            <label className="form-label">Initial notes (optional) - Pre-session observations</label>
            <textarea className="form-input" rows="3" placeholder="Notes..." value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
          </div>
        </div>

        {/* Recording Card */}
        <div style={{ padding: '20px', background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--color-text)' }}>
            <Icons.Audio /> Recording
          </h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Live Recording Section */}
            <div style={{ padding: '16px', background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
              <h5 style={{ fontWeight: 600, marginBottom: '10px' }}>Record live in browser</h5>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', marginBottom: '10px' }}>
                Hit Record &rarr; Stop when done. Audio preview plays back before submit.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {isRecording ? (
                  <button type="button" className="btn btn-secondary" onClick={stopRecording} style={{ background: 'var(--color-followup-bg)', color: 'var(--color-followup-text)', border: '1px solid var(--color-followup-text)' }}>
                    Stop Recording
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary" onClick={startRecording}>
                    Record Live
                  </button>
                )}
                {isRecording && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="live-timer" style={{ color: 'var(--color-followup-text)', fontWeight: 'bold' }}>{formatTime(recordingSeconds)}</span>
                    <span style={{ width: '10px', height: '10px', background: 'red', borderRadius: '50%', animation: 'pulse 1.5s infinite' }}></span>
                  </div>
                )}
              </div>

              {isRecording && (
                <div style={{ marginTop: '16px' }}>
                  <canvas ref={canvasRef} width="300" height="40" style={{ background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', width: '100%' }} />
                </div>
              )}

              {audioUrl && !isRecording && (
                <div style={{ marginTop: '16px' }}>
                  <label className="form-label" style={{ display: 'block', marginBottom: '8px' }}>Preview before submit</label>
                  <audio src={audioUrl} controls style={{ width: '100%' }} />
                </div>
              )}

              {(isRecording || liveTranscript) && (
                <div style={{ marginTop: '16px', padding: '12px', background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <label className="form-label" style={{ display: 'block', marginBottom: '4px', fontWeight: 600 }}>Live Transcript Preview</label>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text)', margin: 0, minHeight: '20px', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                    {liveTranscript || (isRecording ? "Listening..." : "")}
                  </p>
                </div>
              )}
            </div>

            {/* File Upload Section */}
            <div style={{ padding: '16px', background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
              <h5 style={{ fontWeight: 600, marginBottom: '10px' }}>Or upload existing audio file</h5>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', marginBottom: '10px' }}>
                Drag & drop or browse. Accepts .mp3, .wav, .webm, .m4a
              </p>
              <input type="file" accept=".mp3,.wav,.webm,.m4a" onChange={handleFileChange} style={{ display: 'none' }} id="audio-upload-input" />
              <label htmlFor="audio-upload-input" className="btn btn-secondary" style={{ width: '100%', cursor: 'pointer', textAlign: 'center', border: '1px dashed var(--color-accent-gold)' }}>
                {uploadedFileName ? 'Selected: ' + uploadedFileName : 'Drag & Drop or Browse Audio File'}
              </label>
            </div>
            
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
              Recording is optional — you can submit without audio and add it later.
            </p>
          </div>
        </div>

        {/* Recommendations & Status Card */}
        <div style={{ padding: '20px', background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--color-text)' }}>
            <Icons.Sparkles /> Recommendations & Status
          </h4>
          <div style={{ marginBottom: '16px' }}>
            <label className="form-label">Recommendations</label>
            <textarea 
              className="form-input" 
              rows="3" 
              placeholder="Gemstones, rudraksha etc. recommended..." 
              value={newRecsText} 
              onChange={(e) => setNewRecsText(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Status</label>
            <select 
              className="form-input" 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              required
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Follow-Up Required">Follow-Up Required</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }} disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Submit Consultation'}
          </button>
        </div>

      </form>
    </div>
  );
}

// --- STEP 2: Consultation Detail Page Component ---
function ConsultationDetailPage({
  consultationId,
  customers,
  consultations,
  recommendations,
  followups,
  onBack,
  onGoToCustomer,
  onDataChanged
}) {
  const consultation = consultations.find(c => c.id === consultationId);
  if (!consultation) return <div>Consultation not found.</div>;

  const [date, setDate] = useState(consultation.date);
  const [concern, setConcern] = useState(consultation.concern);
  const [status, setStatus] = useState(consultation.status);
  const [notes, setNotes] = useState(consultation.notes || '');
  const [isEditingHeader, setIsEditingHeader] = useState(false);

  // Audio player state
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  // Timestamped notes state
  const [newTimestampNoteText, setNewTimestampNoteText] = useState('');
  const [showAddTimestampNote, setShowAddTimestampNote] = useState(false);

  // Inline recommendations state
  const [recName, setRecName] = useState('');
  const [recType, setRecType] = useState('gemstone');
  const [recDesc, setRecDesc] = useState('');
  const [showAddRec, setShowAddRec] = useState(false);

  // Inline follow-ups state
  const [fDate, setFDate] = useState('');
  const [fNotes, setFNotes] = useState('');
  const [showAddFollowup, setShowAddFollowup] = useState(false);

  useEffect(() => {
    setDate(consultation.date);
    setConcern(consultation.concern);
    setStatus(consultation.status);
    setNotes(consultation.notes || '');
  }, [consultation]);

  // Transcribing state poll
  useEffect(() => {
    if (consultation.status !== 'Transcribing...') return;
    const interval = setInterval(async () => {
      await onDataChanged();
    }, 2000);
    return () => clearInterval(interval);
  }, [consultation.status]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleDurationChange = () => setAudioDuration(audio.duration);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [consultation.recording_url]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(e => console.error(e));
      setIsPlaying(true);
    }
  };

  const seekAudio = (time) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  };

  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const updateConsultationFields = async (fields) => {
    try {
      await api.updateConsultation(consultation.id, fields);
      await onDataChanged();
    } catch (err) {
      alert("Failed to update consultation: " + err.message);
    }
  };

  const handleNotesBlur = () => {
    if (notes !== consultation.notes) {
      updateConsultationFields({ notes });
    }
  };

  const handleHeaderSave = async (e) => {
    e.preventDefault();
    await updateConsultationFields({ date, concern, status });
    setIsEditingHeader(false);
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    await updateConsultationFields({ status: newStatus });
  };

  // Timestamped Notes
  const handleAddTimestampedNote = async (e) => {
    e.preventDefault();
    if (!newTimestampNoteText.trim()) return;

    const newNote = {
      seconds: Math.floor(currentTime),
      text: newTimestampNoteText
    };

    const currentNotesList = Array.isArray(consultation.timestamped_notes) 
      ? consultation.timestamped_notes 
      : [];
    
    const updatedNotes = [...currentNotesList, newNote].sort((a, b) => a.seconds - b.seconds);
    await updateConsultationFields({ timestamped_notes: updatedNotes });
    setNewTimestampNoteText('');
    setShowAddTimestampNote(false);
  };

  const handleDeleteTimestampedNote = async (indexToDelete) => {
    const currentNotesList = Array.isArray(consultation.timestamped_notes) 
      ? consultation.timestamped_notes 
      : [];
    const updatedNotes = currentNotesList.filter((_, idx) => idx !== indexToDelete);
    await updateConsultationFields({ timestamped_notes: updatedNotes });
  };

  // Recommendations
  const filteredRecs = recommendations.filter(r => r.consultation_id === consultation.id);
  const handleAddRec = async (e) => {
    e.preventDefault();
    if (!recName.trim() || !recDesc.trim()) return;
    try {
      await api.createRecommendation({
        consultation_id: consultation.id,
        product_name: recName,
        product_type: recType,
        description: recDesc
      });
      setRecName('');
      setRecDesc('');
      setShowAddRec(false);
      await onDataChanged();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteRec = async (id) => {
    if (!window.confirm("Delete this recommendation?")) return;
    try {
      await api.deleteRecommendation(id);
      await onDataChanged();
    } catch (err) {
      alert(err.message);
    }
  };

  // Follow-ups
  const filteredFollowups = followups.filter(f => f.consultation_id === consultation.id);
  const handleAddFollowup = async (e) => {
    e.preventDefault();
    if (!fDate || !fNotes.trim()) return;
    try {
      await api.createFollowup({
        consultation_id: consultation.id,
        date: fDate,
        notes: fNotes,
        status: 'Pending'
      });
      setFDate('');
      setFNotes('');
      setShowAddFollowup(false);
      await onDataChanged();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleFollowup = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    try {
      await api.updateFollowupStatus(id, nextStatus);
      await onDataChanged();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteFollowup = async (id) => {
    if (!window.confirm("Delete this follow-up?")) return;
    try {
      await api.deleteFollowup(id);
      await onDataChanged();
    } catch (err) {
      alert(err.message);
    }
  };

  // Actions Bar
  const handleMarkAsCompleted = async () => {
    setStatus('Completed');
    await updateConsultationFields({ status: 'Completed' });
  };

  const handleDeleteConsultation = async () => {
    if (!window.confirm("Are you sure you want to delete this entire consultation? This cannot be undone.")) return;
    try {
      await api.deleteConsultation(consultation.id);
      await onDataChanged();
      onBack();
    } catch (err) {
      alert("Failed to delete: " + err.message);
    }
  };

  const handleDownloadTranscript = () => {
    const header = `Pundit Ji Consultation Summary\nCustomer: ${consultation.customer_name}\nDate: ${consultation.date}\nConcern: ${consultation.concern}\n\n`;
    const body = consultation.transcript_text || "No transcript text available.";
    const element = document.createElement("a");
    const file = new Blob([header + body], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `Consultation_${consultation.customer_name.replace(/\s+/g, '_')}_Transcript.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Back Link */}
      <div style={{ alignSelf: 'flex-start' }}>
        <button className="btn btn-secondary btn-sm" onClick={onBack}>&larr; Back to Consultations</button>
      </div>

      {/* Header Info */}
      <div className="luxury-card">
        {isEditingHeader ? (
          <form onSubmit={handleHeaderSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="form-label">Consultation Date & time (Editable)</label>
                <input type="text" className="form-input" value={date} onChange={e => setDate(e.target.value)} required />
              </div>
              <div>
                <label className="form-label">Primary Planetary Concern (Editable inline)</label>
                <input type="text" className="form-input" value={concern} onChange={e => setConcern(e.target.value)} required />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary btn-sm">Save Header</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIsEditingHeader(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span className="gold-badge" style={{ cursor: 'pointer' }} onClick={() => onGoToCustomer(consultation.customer_id)}>
                Customer name: {consultation.customer_name}
              </span>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text)', marginTop: '8px' }}>
                Concern: {concern}
              </h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', display: 'block', marginTop: '4px' }}>
                Date & time: {date}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <select className="form-input" value={status} onChange={handleStatusChange} style={{ width: 'auto', padding: '6px 12px', fontSize: '0.85rem' }}>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Follow-Up Required">Follow-Up Required</option>
              </select>
              <button className="btn btn-secondary btn-sm" onClick={() => setIsEditingHeader(true)}>Edit Header</button>
            </div>
          </div>
        )}
      </div>

      {/* Audio player / transcript */}
      {consultation.recording_url && (
        <div className="audio-player-card">
          <audio ref={audioRef} src={consultation.recording_url} preload="auto" />
          
          <div className="player-controls-row">
            <button type="button" className="btn btn-primary" onClick={togglePlayback} style={{ width: '40px', height: '40px', borderRadius: '50%', padding: 0 }}>
              {isPlaying ? <Icons.Pause /> : <Icons.Play />}
            </button>
            <span className="player-time">{formatTime(currentTime)}</span>
            <div className="player-timeline-bar" onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const newTime = ((e.clientX - rect.left) / rect.width) * audioDuration;
              seekAudio(newTime);
            }}>
              <div className="player-timeline-progress" style={{ width: `${audioDuration ? (currentTime / audioDuration) * 100 : 0}%` }} />
            </div>
            <span className="player-time">{formatTime(audioDuration || consultation.duration_seconds)}</span>
          </div>

          <div className="transcript-sync-container">
            {consultation.status === 'Transcribing...' ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '24px' }}>
                <span className="loading-spinner" style={{ width: '24px', height: '24px', border: '3px solid var(--color-accent-gold)', borderTop: '3px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></span>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-accent-gold)', fontWeight: 600 }}>Whisper Transcribing Audio...</span>
              </div>
            ) : consultation.transcript_segments && consultation.transcript_segments.length > 0 ? (
              consultation.transcript_segments.map((seg, idx) => {
                const isActive = currentTime >= seg.start && currentTime < seg.end;
                return (
                  <p key={idx} className={`transcript-segment-line \${isActive ? 'active' : ''}`} onClick={() => seekAudio(seg.start)}>
                    <strong style={{ fontSize: '0.75rem', marginRight: '8px', color: 'var(--color-accent-gold)' }}>
                      [${formatTime(seg.start)}]
                    </strong>
                    {seg.text}
                  </p>
                );
              })
            ) : (
              <div style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', padding: '8px' }}>
                {consultation.transcript_text || "No synchronized transcript segments available."}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Split grid for notes and details */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* Left Column: Notes & Timestamped Notes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* General Notes Card */}
          <div className="luxury-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px' }}>
              General consultation notes
            </h3>
            <textarea
              className="form-input"
              rows="6"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              onBlur={handleNotesBlur}
              placeholder="Auto-saved on blur..."
            />
          </div>

        </div>

        {/* Right Column: Recommendations & Follow-ups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Recommendations Card */}
          <div className="luxury-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem' }}>Recommendations</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>List of products recommended</p>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAddRec(!showAddRec)}>
                {showAddRec ? 'Cancel' : 'Add recommendation inline'}
              </button>
            </div>

            {showAddRec && (
              <form onSubmit={handleAddRec} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px', padding: '12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                <div>
                  <label className="form-label">Product Name</label>
                  <input type="text" className="form-input" value={recName} onChange={e => setRecName(e.target.value)} required />
                </div>
                <div>
                  <label className="form-label">Product Type Badge</label>
                  <select className="form-input" value={recType} onChange={e => setRecType(e.target.value)}>
                    <option value="gemstone">Gemstone</option>
                    <option value="bracelet">Bracelet</option>
                    <option value="rudraksha">Rudraksha</option>
                    <option value="yantra">Yantra</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Remedy Description</label>
                  <textarea className="form-input" rows="2" value={recDesc} onChange={e => setRecDesc(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary btn-sm">Add</button>
              </form>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredRecs.map(r => (
                <div key={r.id} style={{ padding: '12px', background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <strong style={{ fontSize: '0.92rem' }}>{r.product_name}</strong>
                    <span className="gold-badge" style={{ margin: '4px 0 6px 8px', display: 'inline-block', fontSize: '0.7rem' }}>{r.product_type}</span>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-light)', marginTop: '4px' }}>{r.description}</p>
                  </div>
                  <button type="button" className="btn btn-secondary btn-sm" style={{ color: 'var(--color-followup-text)', padding: '4px 8px', fontSize: '0.75rem' }} onClick={() => handleDeleteRec(r.id)}>Delete</button>
                </div>
              ))}
              {filteredRecs.length === 0 && (
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>No recommendations added yet.</span>
              )}
            </div>
          </div>



        </div>

      </div>

      {/* Actions Bar */}
      <div className="actions-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', marginTop: '20px' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="button" className="btn btn-secondary" onClick={handleExportPDF}>Export PDF</button>
          <button type="button" className="btn btn-secondary" onClick={handleDownloadTranscript}>Download transcript.txt</button>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {status !== 'Completed' && (
            <button type="button" className="btn btn-primary" onClick={handleMarkAsCompleted}>Mark as completed</button>
          )}
          <button type="button" className="btn btn-secondary" style={{ color: 'var(--color-followup-text)', borderColor: 'var(--color-followup-text)' }} onClick={handleDeleteConsultation}>Delete consultation</button>
        </div>
      </div>

    </div>
  );
}

export default function App() {
  const handleDeleteConsultationTable = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete consultation for "${name}"?`)) return;
    try {
      await api.deleteConsultation(id);
      fetchDashboardData();
    } catch (err) {
      alert("Failed to delete: " + err.message);
    }
  };
  // Routing & Authentication State
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'login' | 'signup' | 'dashboard'
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'customers' | 'consultations' | 'recommendations' | 'followups' | 'products' | 'reports' | 'settings'
  const [user, setUser] = useState(null);
  // Customer Detail States
  const [selectedCustomerDetail, setSelectedCustomerDetail] = useState(null);
  
  // Custom consultations page flow states
  const [consultationView, setConsultationView] = useState('list'); // 'list' | 'new' | 'detail'
  const [preselectedCustomerId, setPreselectedCustomerId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterStartDate, setFilterStartDate] = useState('');
  const [filterEndDate, setFilterEndDate] = useState('');




  
  // Dashboard & Application Data State
  const [stats, setStats] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [followups, setFollowups] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Audio Player State
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef(null);

  // Form Modals State
  const [activeModal, setActiveModal] = useState(null); // null | 'customer' | 'consultation' | 'followup' | 'recommendation'
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Reset modal messages when modal changes
  useEffect(() => {
    setFormError('');
    setFormSuccess('');
  }, [activeModal]);

  // Auto-authentication check on mount
  useEffect(() => {
    const token = localStorage.getItem('pundit_ji_token');
    const cachedUser = localStorage.getItem('pundit_ji_user');
    if (token && cachedUser) {
      setUser(JSON.parse(cachedUser));
      setCurrentPage('dashboard');
    }
  }, []);

  // Fetch data on dashboard view
  useEffect(() => {
    if (currentPage === 'dashboard') {
      fetchDashboardData();
    }
  }, [currentPage]);

  const fetchDashboardData = async () => {
    try {
      const dashboardStats = await api.getStats();
      const customersList = await api.getCustomers();
      const consultationsList = await api.getConsultations();
      const recommendationsList = await api.getRecommendations();
      const followupsList = await api.getFollowups();

      setStats(dashboardStats);
      setCustomers(customersList);
      setConsultations(consultationsList);
      setRecommendations(recommendationsList);
      setFollowups(followupsList);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      // If unauthorized, logout
      if (err.message.includes('expired') || err.message.includes('Token') || err.message.includes('missing')) {
        handleLogout();
      }
    }
  };

  const handleLogout = () => {
    api.logout();
    setUser(null);
    setCurrentPage('landing');
    setActiveTab('overview');
    setSelectedConsultation(null);
  };

  // Audio Sync helper logic
  useEffect(() => {
    if (!audioRef.current) return;
    
    const audio = audioRef.current;
    
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleDurationChange = () => {
      setAudioDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [selectedConsultation]);

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
      setIsPlaying(true);
    }
  };

  const seekAudio = (time) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // --- Modal Form Handlers ---
  const handleCreateCustomer = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');

    try {
      await api.createCustomer({ name, email, phone });
      setFormSuccess('Customer added successfully!');
      setTimeout(() => {
        setActiveModal(null);
        fetchDashboardData();
      }, 1000);
    } catch (err) {
      setFormError(err.message || 'Failed to add customer.');
    }
  };

  const handleCreateConsultation = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    const formData = new FormData(e.target);
    const customer_id = formData.get('customer_id');
    const date = formData.get('date');
    const concern = formData.get('concern');
    const status = formData.get('status');
    const notes = formData.get('notes');

    // For presentation purposes, mock a transcript & duration if recording is selected
    const duration_seconds = 38;
    const mockSegments = [
      { start: 0.0, end: 5.5, text: "Welcome. Let's analyze your planetary transit alignments today." },
      { start: 5.5, end: 12.0, text: "I see that your Saturn dasha is active, but your natal Jupiter in the 9th house is weak." },
      { start: 12.0, end: 18.2, text: "This imbalance is causing obstacles in your business ventures and financial blocks." },
      { start: 18.2, end: 24.8, text: "I strongly recommend wearing a Natural Yellow Sapphire (Pukhraj) of at least five carats." },
      { start: 24.8, end: 32.5, text: "You should set it in a gold ring and wear it on your index finger on a Thursday morning after purification." },
      { start: 32.5, end: 38.0, text: "Let's track your energy alignment and meet again in two weeks for a follow-up." }
    ];
    const transcript_text = mockSegments.map(s => s.text).join(' ');

    try {
      await api.createConsultation({
        customer_id: Number(customer_id),
        date,
        concern,
        status,
        recording_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        duration_seconds,
        transcript_text,
        transcript_segments: mockSegments,
        notes
      });
      setFormSuccess('Consultation recorded successfully!');
      setTimeout(() => {
        setActiveModal(null);
        fetchDashboardData();
      }, 1000);
    } catch (err) {
      setFormError(err.message || 'Failed to record consultation.');
    }
  };

  const handleCreateRecommendation = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    const formData = new FormData(e.target);
    const consultation_id = formData.get('consultation_id');
    const product_name = formData.get('product_name');
    const product_type = formData.get('product_type');
    const description = formData.get('description');

    try {
      await api.createRecommendation({
        consultation_id: Number(consultation_id),
        product_name,
        product_type,
        description
      });
      setFormSuccess('Product recommendation logged!');
      setTimeout(() => {
        setActiveModal(null);
        fetchDashboardData();
      }, 1000);
    } catch (err) {
      setFormError(err.message || 'Failed to log recommendation.');
    }
  };

  const handleCreateFollowup = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    const formData = new FormData(e.target);
    const consultation_id = formData.get('consultation_id');
    const date = formData.get('date');
    const notes = formData.get('notes');

    try {
      await api.createFollowup({
        consultation_id: Number(consultation_id),
        date,
        notes,
        status: 'Pending'
      });
      setFormSuccess('Follow-up call scheduled!');
      setTimeout(() => {
        setActiveModal(null);
        fetchDashboardData();
      }, 1000);
    } catch (err) {
      setFormError(err.message || 'Failed to schedule follow-up.');
    }
  };

  const handleToggleFollowupStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    try {
      await api.updateFollowupStatus(id, newStatus);
      fetchDashboardData();
    } catch (err) {
      alert('Failed to update follow-up status.');
    }
  };

  // Filter consultations or customers based on search and filters
  const filteredConsultations = consultations.filter(c => {
    const matchesSearch = c.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.concern?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.notes?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'All' || c.status === filterStatus;
    
    let matchesDate = true;
    if (filterStartDate) {
      matchesDate = matchesDate && new Date(c.date.split(' ')[0]) >= new Date(filterStartDate);
    }
    if (filterEndDate) {
      matchesDate = matchesDate && new Date(c.date.split(' ')[0]) <= new Date(filterEndDate);
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const filteredCustomers = customers.filter(cust =>
    cust.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cust.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cust.phone?.includes(searchQuery)
  );

  // --- Sub-components for Views ---

  // --- Sub-components for Views ---
  // (Helper pages moved to top level as stable components)

  // Page 4: Dashboard
  function DashboardView() {
    return (
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div>
            <div className="sidebar-logo">
              <Icons.Gem />
              <span>Pundit Ji</span>
            </div>
            <ul className="sidebar-menu">
              <li className="sidebar-item">
                <a className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => { setActiveTab('overview'); setSelectedCustomerDetail(null); setSelectedConsultation(null); }}>
                  <Icons.Activity /> Dashboard
                </a>
              </li>
              <li className="sidebar-item">
                <a className={`sidebar-link ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => { setActiveTab('customers'); setSelectedCustomerDetail(null); setSelectedConsultation(null); }}>
                  <Icons.User /> Customers
                </a>
              </li>
              <li className="sidebar-item">
                <a className={`sidebar-link ${activeTab === 'consultations' ? 'active' : ''}`} onClick={() => { setActiveTab('consultations'); setSelectedCustomerDetail(null); }}>
                  <Icons.Audio /> Consultations
                </a>
              </li>


              <li className="sidebar-item">
                <a className={`sidebar-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => { setActiveTab('settings'); setSelectedCustomerDetail(null); setSelectedConsultation(null); }}>
                  <Icons.Settings /> Settings
                </a>
              </li>
            </ul>
          </div>

          <div className="sidebar-footer">
            <a className="sidebar-link" onClick={handleLogout} style={{ color: 'var(--color-followup-text)' }}>
              <Icons.LogOut /> Logout
            </a>
          </div>
        </aside>

        {/* Main Panel */}
        <main className="main-panel">
          {/* Top Header */}
          {activeTab !== 'settings' && !(activeTab === 'consultations' && consultationView !== 'list') && (
            <header className="dashboard-header">
              {(activeTab === 'customers' || activeTab === 'consultations') && (
                <div className="header-search">
                  <Icons.Search />
                  <input
                    type="text"
                    className="search-input"
                    placeholder={
                      activeTab === 'consultations' ? 'Search consultations...' :
                      'Search customers...'
                    }
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              )}

              <div className="header-right">
                <span className="header-date">
                  {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                </span>



                <div className="user-profile">
                  <div className="avatar">
                    {user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2) : 'C'}
                  </div>
                  <div className="user-info">
                    <span className="user-name">{user?.name || 'Consultant'}</span>
                    <span className="user-role">Consultant</span>
                  </div>
                </div>
              </div>
            </header>
          )}

          {/* Dashboard Body Contents */}
          <div className="dashboard-content">
            {activeTab === 'overview' && renderOverviewTab()}
            {activeTab === 'customers' && renderCustomersTab()}
            {activeTab === 'consultations' && renderConsultationsTab()}


            {activeTab === 'settings' && renderSettingsTab()}
          </div>
        </main>

        {/* Modal Manager */}
        {activeModal && renderModal()}
      </div>
    );
  }

  // --- Subviews / Tab Renders ---

  // Overview Tab
  function renderOverviewTab() {
    const todayStr = new Date().toISOString().split('T')[0];
    const todaysConsultations = consultations.filter(c => c.date === todayStr);
    const recentConsultations = consultations.slice(0, 5);
    const pendingFollowupsCount = followups.filter(f => f.status === 'Pending').length;

    return (
      <>
        {/* Quick Actions Panel */}
        <section className="quick-actions-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '30px' }}>
          <div className="action-btn-card" onClick={() => setActiveModal('customer')}>
            <div className="action-btn-icon"><Icons.User /></div>
            <span className="action-btn-label">New Customer</span>
          </div>
          <div className="action-btn-card" onClick={() => {
            setPreselectedCustomerId(null);
            setSelectedConsultation(null);
            setConsultationView('new');
            setActiveTab('consultations');
          }}>
            <div className="action-btn-icon"><Icons.Audio /></div>
            <span className="action-btn-label">New Consultation</span>
          </div>
        </section>

        {/* Metrics Overview Grid */}
        <section className="overview-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '30px' }}>
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-label">Total Customers</span>
              <div className="metric-icon-wrap"><Icons.User /></div>
            </div>
            <div className="metric-value-row">
              <span className="metric-value">{customers.length}</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-label">Total Consultations</span>
              <div className="metric-icon-wrap"><Icons.Audio /></div>
            </div>
            <div className="metric-value-row">
              <span className="metric-value">{consultations.length}</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-label">Pending Follow-Ups</span>
              <div className="metric-icon-wrap"><Icons.Calendar /></div>
            </div>
            <div className="metric-value-row">
              <span className="metric-value">{pendingFollowupsCount}</span>
            </div>
          </div>
        </section>

        {/* Dashboard Split Grid */}
        <div className="dashboard-split-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          {/* Left Column: Recent and Today's Consultations */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Today's Consultations */}
            <div className="table-card">
              <div className="table-header">
                <h3 className="table-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-warning)' }}></span>
                  Today's Consultations
                </h3>
              </div>
              <div style={{ padding: '0 24px 24px' }}>
                {todaysConsultations.length > 0 ? (
                  <table className="luxury-table" style={{ width: '100%' }}>
                    <thead>
                      <tr>
                        <th>Customer Name</th>
                        <th>Concern</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {todaysConsultations.map((c) => (
                        <tr key={c.id}>
                          <td style={{ fontWeight: 600 }}>{c.customer_name}</td>
                          <td>{c.concern}</td>
                          <td>
                            <span className={'status-badge ' + c.status.toLowerCase().split(' ').join('-')}>
                              {c.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="btn btn-secondary btn-sm"
                              onClick={() => {
                                setSelectedConsultation(c);
                                setConsultationView('detail');
                                setActiveTab('consultations');
                              }}
                            >
                              Open Player
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    No consultations scheduled for today.
                  </div>
                )}
              </div>
            </div>

            {/* Recent 5 Consultations */}
            <div className="table-card">
              <div className="table-header">
                <h3 className="table-title">Recent Consultations (Last 5)</h3>
                <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('consultations')}>View All</button>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="luxury-table">
                  <thead>
                    <tr>
                      <th>Customer Name</th>
                      <th>Date</th>
                      <th>Concern</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentConsultations.map((c) => (
                      <tr key={c.id}>
                        <td style={{ fontWeight: 600 }}>{c.customer_name}</td>
                        <td>{c.date}</td>
                        <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.concern}</td>
                        <td>
                          <span className={'status-badge ' + c.status.toLowerCase().split(' ').join('-')}>
                            {c.status}
                          </span>
                        </td>
                        <td>
                          {c.recording_url ? (
                            <button
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                              onClick={() => {
                                setSelectedConsultation(c);
                                setConsultationView('detail');
                                setActiveTab('consultations');
                              }}
                            >
                              Play Sync
                            </button>
                          ) : (
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>No Audio</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {recentConsultations.length === 0 && (
                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', padding: '24px' }}>No consultations found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* Right Column: Pending Follow-up task list details */}
          <div className="widgets-column">
            <div className="widget-card">
              <h3 className="widget-title">
                <span>Pending Follow-ups</span>
              </h3>
              <div className="calendar-list" style={{ marginTop: '16px' }}>
                {followups.filter(f => f.status === 'Pending').slice(0, 5).map(f => {
                  const dateObj = new Date(f.date);
                  const day = isNaN(dateObj.getDate()) ? '18' : dateObj.getDate();
                  const month = isNaN(dateObj.getMonth()) ? 'JUN' : dateObj.toLocaleString('en-US', { month: 'short' });
                  return (
                    <div className="calendar-item" key={f.id} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                      <div className="calendar-date-box" style={{ minWidth: '45px', textAlign: 'center' }}>
                        <span className="date-day" style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700 }}>{day}</span>
                        <span className="date-month" style={{ display: 'block', fontSize: '0.7rem', color: 'var(--color-accent-gold)', fontWeight: 600 }}>{month}</span>
                      </div>
                      <div className="calendar-details" style={{ flex: 1 }}>
                        <span className="calendar-cust-name" style={{ fontWeight: 600, display: 'block', fontSize: '0.9rem' }}>{f.customer_name}</span>
                        <p className="calendar-desc" style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', margin: '4px 0' }}>{f.notes}</p>
                        <button
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-completed-text)',
                            cursor: 'pointer',
                            padding: '2px 0',
                            fontWeight: 600,
                            fontSize: '0.75rem'
                          }}
                          onClick={() => handleToggleFollowupStatus(f.id, f.status)}
                        >
                          Mark Done
                        </button>
                      </div>
                    </div>
                  );
                })}
                {followups.filter(f => f.status === 'Pending').length === 0 && (
                  <div style={{ textAlign: 'center', padding: '12px 0', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                    No pending follow-ups.
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </>
    );
  }

  // Customers Tab
  function renderCustomersTab() {
    if (selectedCustomerDetail) {
      return (
        <CustomerDetailView
          customer={selectedCustomerDetail}
          consultations={consultations}
          followups={followups}
          recommendations={recommendations}
          onBack={() => setSelectedCustomerDetail(null)}
          onNewConsultation={() => {
            setPreselectedCustomerId(selectedCustomerDetail.id);
            setSelectedConsultation(null);
            setConsultationView('new');
            setActiveTab('consultations');
          }}
          onCustomerUpdated={(updated) => {
            setSelectedCustomerDetail(updated);
            fetchDashboardData();
          }}
          onToggleFollowupStatus={handleToggleFollowupStatus}
          onPlaySync={(c) => {
            setSelectedConsultation(c);
            setActiveTab('consultations');
          }}
        />
      );
    }

    const handleDeleteCustomer = async (id, name) => {
      if (!window.confirm(`Are you sure you want to delete customer "${name}"? This will delete all their consultations and follow-ups as well.`)) {
        return;
      }
      try {
        await api.deleteCustomer(id);
        fetchDashboardData(); // Refresh customers lists and dashboard counts
      } catch (err) {
        alert(err.message || 'Failed to delete customer.');
      }
    };

    return (
      <div className="table-card">
        <div className="table-header">
          <h3 className="table-title">Customer Database</h3>
          <button className="btn btn-primary btn-sm" onClick={() => setActiveModal('customer')}>
            <Icons.Plus /> Add Customer
          </button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="luxury-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Onboarding Date</th>
                <th>Recordings</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((c) => {
                const totalRecordings = consultations.filter(con => con.customer_id === c.id && con.recording_url).length;
                return (
                  <tr key={c.id}>
                    <td 
                      style={{ fontWeight: 600, color: 'var(--color-accent-gold)', cursor: 'pointer' }}
                      onClick={() => setSelectedCustomerDetail(c)}
                    >
                      {c.name}
                    </td>
                    <td>{c.email}</td>
                    <td>{c.phone || 'N/A'}</td>
                    <td>{new Date(c.created_at).toLocaleDateString()}</td>
                    <td>
                      <span className="gold-badge" style={{ margin: 0 }}>
                        {totalRecordings} Recording{totalRecordings !== 1 ? 's' : ''}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          onClick={() => setSelectedCustomerDetail(c)}
                        >
                          View Profile
                        </button>
                        <button 
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '4px 8px', fontSize: '0.75rem', color: 'var(--color-followup-text)' }}
                          onClick={() => handleDeleteCustomer(c.id, c.name)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="6">
                    {renderEmptyState("No Customers Found", "Click 'Add Customer' above to onboard a client.")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // (CustomerProfileDetails tab moved to top level as stable component)

  // Consultations Tab (Includes the synced Whisper player!)
  function renderConsultationsTab() {
    if (consultationView === 'new') {
      return (
        <NewConsultationForm
          customers={customers}
          preselectedCustomerId={preselectedCustomerId}
          onCancel={() => setConsultationView('list')}
          onSubmitSuccess={async (payload) => {
            try {
              const created = await api.createConsultation(payload);
              await fetchDashboardData();
              setSelectedConsultation(created);
              setConsultationView('detail');
            } catch (err) {
              alert("Submit failed: " + err.message);
            }
          }}
        />
      );
    }
    
    if (consultationView === 'detail' && selectedConsultation) {
      return (
        <ConsultationDetailPage
          consultationId={selectedConsultation.id}
          customers={customers}
          consultations={consultations}
          recommendations={recommendations}
          followups={followups}
          onBack={() => {
            setSelectedConsultation(null);
            setConsultationView('list');
          }}
          onGoToCustomer={(customerId) => {
            const cust = customers.find(c => c.id === customerId);
            if (cust) {
              setSelectedCustomerDetail(cust);
              setActiveTab('customers');
            }
          }}
          onDataChanged={fetchDashboardData}
        />
      );
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {/* Filter Toolbar */}
        <div className="luxury-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            {/* Status Filter */}
            <div>
              <label className="form-label" style={{ marginBottom: '4px' }}>Status</label>
              <select className="form-input" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 'auto', padding: '8px 12px' }}>
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Follow-Up Required">Follow-Up Required</option>
                <option value="Transcribing...">Transcribing...</option>
              </select>
            </div>
            
            {/* Start Date */}
            <div>
              <label className="form-label" style={{ marginBottom: '4px' }}>Start Date</label>
              <input type="date" className="form-input" value={filterStartDate} onChange={e => setFilterStartDate(e.target.value)} style={{ width: 'auto', padding: '6px 12px' }} />
            </div>

            {/* End Date */}
            <div>
              <label className="form-label" style={{ marginBottom: '4px' }}>End Date</label>
              <input type="date" className="form-input" value={filterEndDate} onChange={e => setFilterEndDate(e.target.value)} style={{ width: 'auto', padding: '6px 12px' }} />
            </div>
            
            {/* Clear Filters Button */}
            {(filterStatus !== 'All' || filterStartDate || filterEndDate) && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setFilterStatus('All'); setFilterStartDate(''); setFilterEndDate(''); }} style={{ marginTop: '20px' }}>
                Clear Filters
              </button>
            )}
          </div>
          
          <button type="button" className="btn btn-primary" onClick={() => { setPreselectedCustomerId(null); setConsultationView('new'); }} style={{ height: '40px', marginTop: '10px' }}>
            <Icons.Plus /> New Consultation
          </button>
        </div>

        {/* Table list of all consultations */}
        <div className="table-card">
          <div className="table-header">
            <h3 className="table-title">Consultation Records</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="luxury-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Date & Time</th>
                  <th>Core Concern</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredConsultations.map((c) => (
                  <tr key={c.id} style={{ background: selectedConsultation?.id === c.id ? 'rgba(200, 155, 60, 0.05)' : '' }}>
                    <td style={{ fontWeight: 600, color: 'var(--color-accent-gold)', cursor: 'pointer' }} onClick={() => {
                      const cust = customers.find(custObj => custObj.id === c.customer_id);
                      if (cust) {
                        setSelectedCustomerDetail(cust);
                        setActiveTab('customers');
                      }
                    }}>{c.customer_name}</td>
                    <td>{c.date}</td>
                    <td>{c.concern}</td>
                    <td>{c.duration_seconds ? formatTime(c.duration_seconds) : 'No Audio'}</td>
                    <td>
                      <span className={`status-badge ${c.status.toLowerCase().replace(/\s+/g, '-')}`}>
                        {c.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setSelectedConsultation(c);
                            setConsultationView('detail');
                          }}
                        >
                          View Session
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ color: 'var(--color-followup-text)', borderColor: 'var(--color-followup-text)' }}
                          onClick={() => handleDeleteConsultationTable(c.id, c.customer_name)}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredConsultations.length === 0 && (
                  <tr>
                    <td colSpan="6">
                      {renderEmptyState("No Consultations Found", "Refine your filters or click 'New Consultation' to get started.")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }


  // Settings Tab (Editable Profile Name & Email)
  function renderSettingsTab() {
    return <SettingsTab user={user} setUser={setUser} />;
  }

  // Empty State Helper
  function renderEmptyState(title, desc) {
    return (
      <div className="empty-state">
        <svg className="empty-state-svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="9" strokeWidth="1" />
          <path d="M12 15h.01M12 9v4" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <h4 className="empty-state-title">{title}</h4>
        <p className="empty-state-desc">{desc}</p>
      </div>
    );
  }

  // Modal Render helper
  function renderModal() {
    return (
      <div className="modal-overlay" onClick={() => setActiveModal(null)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setActiveModal(null)}>&times;</button>
          
          {formError && <div className="alert-banner error" style={{padding: '8px 12px', marginBottom: '16px'}}>{formError}</div>}
          {formSuccess && <div className="alert-banner success" style={{padding: '8px 12px', marginBottom: '16px'}}>{formSuccess}</div>}

          {activeModal === 'customer' && (
            <>
              <h3 className="modal-title">Add Customer Profile</h3>
              <form onSubmit={handleCreateCustomer}>
                <div className="form-group">
                  <label className="form-label">Customer Name</label>
                  <input type="text" name="name" className="form-input" placeholder="e.g. Aarav Mehta" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" name="email" className="form-input" placeholder="aarav@gmail.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="text" name="phone" className="form-input" placeholder="+91 99999 88888" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Onboard Customer
                </button>
              </form>
            </>
          )}

          {activeModal === 'consultation' && (
            <>
              <h3 className="modal-title">Record New Consultation</h3>
              <form onSubmit={handleCreateConsultation}>
                <div className="form-group">
                  <label className="form-label">Select Customer</label>
                  <select name="customer_id" className="form-input" required>
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Consultation Date</label>
                  <input type="date" name="date" className="form-input" defaultValue={new Date().toISOString().split('T')[0]} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Primary Planetary Concern</label>
                  <input type="text" name="concern" className="form-input" placeholder="e.g. Weak Jupiter, Career blockages" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select name="status" className="form-input" required>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                    <option value="Follow-Up Required">Follow-Up Required</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Detailed Notes</label>
                  <textarea name="notes" className="form-input" rows="3" placeholder="Consultation notes..."></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Log Consultation Recording
                </button>
              </form>
            </>
          )}

          {activeModal === 'recommendation' && (
            <>
              <h3 className="modal-title">Log Product Recommendation</h3>
              <form onSubmit={handleCreateRecommendation}>
                <div className="form-group">
                  <label className="form-label">Select Consultation Session</label>
                  <select name="consultation_id" className="form-input" required>
                    {consultations.map(c => (
                      <option key={c.id} value={c.id}>{c.customer_name} - {c.concern} ({c.date})</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Product Name</label>
                  <input type="text" name="product_name" className="form-input" placeholder="e.g. Natural Yellow Sapphire" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Product Type</label>
                  <select name="product_type" className="form-input" required>
                    <option value="gemstone">Gemstone</option>
                    <option value="bracelet">Bracelet</option>
                    <option value="rudraksha">Rudraksha</option>
                    <option value="yantra">Yantra</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Spiritual / Remedy details</label>
                  <textarea name="description" className="form-input" rows="3" placeholder="Set in gold, wear on index finger Thursday..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Add Recommendation
                </button>
              </form>
            </>
          )}

          {activeModal === 'followup' && (
            <>
              <h3 className="modal-title">Schedule Follow-Up</h3>
              <form onSubmit={handleCreateFollowup}>
                <div className="form-group">
                  <label className="form-label">Select Consultation</label>
                  <select name="consultation_id" className="form-input" required>
                    {consultations.map(c => (
                      <option key={c.id} value={c.id}>{c.customer_name} - {c.concern}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Scheduled Date</label>
                  <input type="date" name="date" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Follow-Up Agenda / Task Notes</label>
                  <textarea name="notes" className="form-input" rows="3" placeholder="Confirm gemstone wear comfort..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Schedule Tasks
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    );
  }

  // Main router switch
  return (
    <>
      {currentPage === 'landing' && <LandingPage setCurrentPage={setCurrentPage} />}
      {currentPage === 'login' && <LoginPage setCurrentPage={setCurrentPage} setUser={setUser} />}
      {currentPage === 'signup' && <SignUpPage setCurrentPage={setCurrentPage} setUser={setUser} />}
      {currentPage === 'dashboard' && DashboardView()}
    </>
  );
}
