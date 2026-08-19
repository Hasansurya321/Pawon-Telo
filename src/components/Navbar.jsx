import { useState, useEffect } from 'react';
import { Leaf, Menu, X } from 'lucide-react';
import { WHATSAPP_URL, NAV_LINKS } from '../data/config';
import '../styles/navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean);
      let current = sections[0]?.getAttribute('id') || 'hero';

      for (const section of sections) {
        const { top, bottom } = section.getBoundingClientRect();
        if (top <= 120 && bottom > 120) {
          current = section.getAttribute('id');
        }
      }

      setActiveSection(`#${current}`);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    setIsOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner site-container">
        <a
          href="#hero"
          className="navbar__logo navbar__brand"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero');
          }}
        >
          <Leaf size={28} className="navbar__logo-icon" strokeWidth={1.5} />
          <span className="navbar__logo-text">
            Singkong <em>Keju O-3</em>
          </span>
        </a>

        <button className="navbar__toggle" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`navbar__menu ${isOpen ? 'navbar__menu--open' : ''}`}>
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`navbar__link ${activeSection === link.href ? 'navbar__link--active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="navbar__wa-btn" aria-label="WhatsApp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
            <button className="navbar__cta" onClick={() => scrollToSection('#products')}>
              Lihat Produk
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
