import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Mail,
  Phone,
} from 'lucide-react';
import { FOCUS_FILTERS, RESUME_DATA, type FocusFilterOption } from './data/resumeData';
import { EarlierCompanyLogo, GoogleLogo, LinkedinIcon } from './components/CompanyLogos';
import { RevealSection } from './components/RevealSection';

export function App() {
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({});
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<'experience' | 'education' | null>(null);
  const [activeFilter, setActiveFilter] = useState<FocusFilterOption['id']>('all');
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const expEl = document.getElementById('experience');
    const eduEl = document.getElementById('education');
    if (!expEl || !eduEl) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      if (scrollPos >= eduEl.offsetTop) {
        setActiveSection('education');
      } else if (scrollPos >= expEl.offsetTop) {
        setActiveSection('experience');
      } else {
        setActiveSection(null);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleRoleBullets = (roleId: string) => {
    setExpandedRoles((prev) => ({ ...prev, [roleId]: !prev[roleId] }));
  };

  const toggleAccordion = (itemId: string) => {
    setOpenAccordions((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.contact.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = RESUME_DATA.contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      const response = await fetch(RESUME_DATA.pdfUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = RESUME_DATA.pdfFilename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch {
      window.open(RESUME_DATA.pdfUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div id="top">
      {/* Sticky Top Navigation */}
      <nav className="site-nav" aria-label="Primary navigation">
        <div className="site-nav__inner">
          <a id="nav-brand-link" href="#top" className="site-nav__brand">
            {RESUME_DATA.brand}
          </a>

          <div className="site-nav__links">
            <a
              id="nav-experience-link"
              href="#experience"
              className={`site-nav__link ${
                activeSection === 'experience' ? 'site-nav__link--active' : ''
              }`}
            >
              Experience
            </a>
            <a
              id="nav-education-link"
              href="#education"
              className={`site-nav__link ${
                activeSection === 'education' ? 'site-nav__link--active' : ''
              }`}
            >
              Education
            </a>
          </div>

          <button
            id="download-pdf-btn"
            type="button"
            onClick={handleDownloadPdf}
            className="btn-download"
          >
            <Download size={15} strokeWidth={2} aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="page-main">
        {/* Hero / Executive Summary */}
        <RevealSection immediatelyVisible>
          <div className="hero-header">
            <div className="hero-portrait-frame">
              <img
                src={RESUME_DATA.headshotUrl}
                alt={RESUME_DATA.name}
                className="hero-portrait-img"
              />
            </div>

            <div className="hero-identity">
              <h1 className="hero-name">{RESUME_DATA.name}</h1>
              <p className="hero-role">{RESUME_DATA.headline}</p>

              <div className="hero-contacts">
                <a
                  id="hero-phone-link"
                  href={RESUME_DATA.contact.phoneHref}
                  className="hero-contact-link"
                >
                  <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{RESUME_DATA.contact.phoneDisplay}</span>
                </a>

                <span className="hero-email-group">
                  <a
                    id="hero-email-link"
                    href={RESUME_DATA.contact.emailHref}
                    className="hero-contact-link"
                  >
                    <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{RESUME_DATA.contact.email}</span>
                  </a>
                  <button
                    id="copy-email-btn"
                    type="button"
                    onClick={handleCopyEmail}
                    className={`btn-copy-email ${emailCopied ? 'btn-copy-email--copied' : ''}`}
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {emailCopied ? (
                      <>
                        <Check size={12} strokeWidth={2.2} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <Copy size={12} strokeWidth={1.85} aria-hidden="true" />
                    )}
                  </button>
                </span>

                <a
                  id="hero-linkedin-link"
                  href={RESUME_DATA.contact.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-contact-link"
                >
                  <LinkedinIcon size={14} />
                  <span>{RESUME_DATA.contact.linkedinLabel}</span>
                </a>
              </div>
            </div>
          </div>

          <p className="hero-summary">{RESUME_DATA.summary}</p>

          {/* Editorial Impact Strip */}
          <div className="impact-strip" aria-label="Career impact highlights">
            {RESUME_DATA.impactHighlights.map((stat) => (
              <div key={stat.label} className="impact-stat">
                <span className="impact-stat__value">{stat.value}</span>
                <span className="impact-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* Work Experience */}
        <RevealSection id="experience">
          <div className="section-heading-bar">
            <h2 className="section-title">Work Experience</h2>
            <span className="section-meta">{RESUME_DATA.experienceSpan}</span>
          </div>

          {/* Google Header + Focus Filter */}
          <div className="experience-toolbar">
            <div className="company-header" style={{ marginBottom: 0 }}>
              <div className="company-badge-lg">
                <GoogleLogo />
              </div>
              <div>
                <h3 className="company-name">{RESUME_DATA.featuredCompany.name}</h3>
                <p className="company-meta">{RESUME_DATA.featuredCompany.meta}</p>
              </div>
            </div>

            <div className="focus-filter-bar" role="group" aria-label="Filter highlights by focus area">
              {FOCUS_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    id={`focus-filter-${filter.id}`}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    aria-pressed={isActive}
                    className={`focus-pill ${isActive ? 'focus-pill--active' : ''}`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Google Timeline Roles */}
          <div className="timeline-roles">
            {RESUME_DATA.featuredCompany.roles.map((role) => {
              const filteredBullets =
                activeFilter === 'all'
                  ? role.bullets
                  : role.bullets.filter((b) => b.tags.includes(activeFilter));

              if (filteredBullets.length === 0) {
                return null;
              }

              const isFiltering = activeFilter !== 'all';
              const isExpanded = isFiltering || Boolean(expandedRoles[role.id]);
              const initialLimit = role.initialVisibleCount ?? filteredBullets.length;
              const hasHiddenBullets = !isFiltering && filteredBullets.length > initialLimit;
              const hiddenCount = filteredBullets.length - initialLimit;
              const visibleBullets = isExpanded
                ? filteredBullets
                : filteredBullets.slice(0, initialLimit);

              return (
                <article key={role.id} className="timeline-role">
                  <span className="timeline-node" aria-hidden="true" />

                  <div className="role-sidebar">
                    <h4 className="role-department">{role.department}</h4>
                    <p className="role-title">{role.title}</p>
                    <p className="role-dates">{role.dates}</p>
                  </div>

                  <div>
                    <ul className="bullet-list">
                      {visibleBullets.map((bullet, idx) => (
                        <li key={`${role.id}-bullet-${idx}`} className="bullet-item">
                          <ArrowRight
                            size={15}
                            strokeWidth={1.75}
                            className="bullet-arrow"
                            aria-hidden="true"
                          />
                          <span>
                            {bullet.label && (
                              <>
                                <strong className="bullet-label">{bullet.label}</strong>{' '}
                              </>
                            )}
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {hasHiddenBullets && (
                      <button
                        id={`toggle-bullets-${role.id}`}
                        type="button"
                        onClick={() => toggleRoleBullets(role.id)}
                        aria-expanded={isExpanded}
                        className="btn-show-more"
                      >
                        {isExpanded ? (
                          <>
                            <span>Show fewer</span>
                            <ChevronUp size={14} aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <span>Show {hiddenCount} more</span>
                            <ChevronDown size={14} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Earlier Career Accordions */}
          <div className="earlier-career-block">
            <div className="earlier-header">
              <h3 className="eyebrow-mono">Earlier career</h3>
              <span className="section-meta">{RESUME_DATA.earlierCareerSpan}</span>
            </div>

            <div className="accordion-card">
              {RESUME_DATA.earlierCareer.map((item) => {
                const isOpen = Boolean(openAccordions[item.id]);
                return (
                  <div key={item.id} className="accordion-item">
                    <button
                      id={`accordion-btn-${item.id}`}
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggleAccordion(item.id)}
                    >
                      <div className="accordion-trigger__left">
                        <div className="company-badge-sm">
                          <EarlierCompanyLogo logoKey={item.logoKey} />
                        </div>
                        <div>
                          <div className="accordion-title-line">
                            <span className="accordion-company">{item.company}</span>
                            <span className="accordion-dot">·</span>
                            <span>{item.title}</span>
                          </div>
                          <span className="accordion-dates-mobile">{item.dates}</span>
                        </div>
                      </div>

                      <div className="accordion-trigger__right">
                        <span className="accordion-dates">{item.dates}</span>
                        <ChevronDown
                          size={15}
                          className={`accordion-chevron ${
                            isOpen ? 'accordion-chevron--open' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="accordion-panel">
                        <ul className="bullet-list">
                          {item.bullets.map((bullet, idx) => (
                            <li key={`${item.id}-bullet-${idx}`} className="bullet-item">
                              <ArrowRight
                                size={15}
                                strokeWidth={1.75}
                                className="bullet-arrow"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </RevealSection>

        {/* Discipline & Foundation (Education + Off the clock) */}
        <RevealSection id="education">
          <div className="section-heading-bar">
            <h2 className="section-title">Discipline &amp; Foundation</h2>
            <span className="section-meta section-meta--hide-xs">
              Education · Off the clock
            </span>
          </div>

          <div className="foundation-grid">
            <div className="education-column">
              <div>
                <h3 className="eyebrow-mono">Education &amp; Certifications</h3>
                <p className="education-degree">{RESUME_DATA.education.degree}</p>
              </div>

              <div>
                <span className="certifications-label">Certifications</span>
                <p className="certifications-text">{RESUME_DATA.education.certifications}</p>
              </div>
            </div>

            <div className="offclock-card">
              <div className="offclock-glow" aria-hidden="true" />
              <h3 className="offclock-eyebrow">Off the clock</h3>

              <div className="offclock-list">
                {RESUME_DATA.offTheClock.map((item) => (
                  <div key={item.title}>
                    <p className="offclock-item-title">{item.title}</p>
                    {item.subtitle && (
                      <p className="offclock-item-subtitle">{item.subtitle}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="site-footer__inner">
          <span className="site-footer__brand">{RESUME_DATA.brand}</span>

          <div className="site-footer__links">
            <a
              id="footer-phone-link"
              href={RESUME_DATA.contact.phoneHref}
              className="site-footer__link"
            >
              {RESUME_DATA.contact.phoneDisplay}
            </a>
            <a
              id="footer-email-link"
              href={RESUME_DATA.contact.emailHref}
              className="site-footer__link"
            >
              {RESUME_DATA.contact.email}
            </a>
            <a
              id="footer-linkedin-link"
              href={RESUME_DATA.contact.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="site-footer__link"
            >
              {RESUME_DATA.contact.linkedinLabel}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
