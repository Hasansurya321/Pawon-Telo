import { Leaf, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/config';
import heroImage from '../assets/images/hero sections/hero section.webp';
import '../styles/hero.css';

export default function HeroSection() {
  return (
    <section className="hero" id="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="site-container hero__container">
        <div className="hero__inner">
          <div className="hero__content">
            <h1 className="hero__title">
              Aneka Olahan dari
              <br />
              <em>UMKM Singkong Keju O-3</em>
            </h1>
            <p className="hero__description">
              Singkong Keju O-3 menghadirkan berbagai olahan makanan tradisional berbahan dasar singkong yang sehat, lezat, bebas bahan pengawet, dan bergizi. Diproduksi secara higienis menggunakan bahan berkualitas untuk memberikan cita
              rasa terbaik bagi setiap pelanggan.
            </p>
            <div className="hero__actions">
              <button
                className="hero__btn hero__btn--primary"
                onClick={() => {
                  const el = document.querySelector('#products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Leaf size={18} />
                Lihat Produk
              </button>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hero__btn hero__btn--secondary">
                <MessageCircle size={18} />
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
