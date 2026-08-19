import { Leaf, MapPin, Mail, Phone } from 'lucide-react';
import { NAV_LINKS } from '../data/config';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="site-container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <Leaf size={24} className="footer__logo-icon" strokeWidth={1.5} />
              <span className="footer__logo-text">
                Singkong <em>Keju O-3</em>
              </span>
            </div>
            <p className="footer__desc">Singkong Keju O-3 merupakan UMKM lokal Desa Piji yang memproduksi makanan tradisional berbahan dasar singkong dengan kualitas terbaik.</p>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Menu</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.querySelector(link.href);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Kontak</h4>
            <ul className="footer__contact">
              {/* TODO: Ganti alamat placeholder berikut dengan alamat resmi Singkong Keju O-3. */}
              <li>
                <MapPin size={16} />
                <span>Desa Piji, Kecamatan Dawe, Kabupaten Kudus</span>
              </li>
              {/* TODO: Ganti email placeholder berikut dengan email resmi Singkong Keju O-3. */}
              <li>
                <Mail size={16} />
                <span>info@singkongkejuo3.com</span>
              </li>
              {/* TODO: Ganti nomor telepon placeholder berikut dengan nomor resmi Singkong Keju O-3. */}
              <li>
                <Phone size={16} />
                <span>+62 xxx xxxx xxxx</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Singkong Keju O-3. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
