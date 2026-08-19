import { MapPin, Sprout, MessageCircle } from 'lucide-react';
import { umkmInfo, umkmDetails } from '../data/umkm';
import locationImg from '../assets/images/locations/Peta Lokasi Singkong O-3.webp';
import '../styles/umkm.css';

const iconMap = {
  MapPin,
  Sprout,
};

export default function UmkmSection() {
  const waMessage = `Halo, saya ingin memesan produk Singkong Keju O-3.`;
  const waUrl = `https://wa.me/${umkmInfo.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  return (
    <section className="umkm-section" id="umkm">
      <div className="umkm-section__grid">
        <div className="umkm-section__media">
          <img src={locationImg} alt="Peta Lokasi UMKM Singkong Keju O-3 – Desa Piji, Dawe, Kudus" className="umkm-section__img" loading="lazy" decoding="async" />
          <div className="umkm-section__badge">
            <MapPin size={14} />
            <span>Desa Piji, Dawe, Kudus</span>
          </div>
        </div>

        <div className="umkm-section__content">
          <div className="umkm-section__inner">
            <span className="section-label">UMKM SINGKONG KEJU O-3</span>
            <h2 className="section-title">
              Mengenal UMKM
              <br />
              Singkong Keju O-3
            </h2>
            <p className="section-desc">{umkmInfo.description}</p>

            <div className="umkm-section__details">
              {umkmDetails.map((item, index) => {
                const IconComponent = iconMap[item.icon];
                return (
                  <div className="umkm-detail-item" key={index}>
                    {IconComponent && <IconComponent size={22} className="umkm-detail-item__icon" strokeWidth={1.5} />}
                    <div className="umkm-detail-item__info">
                      <span className="umkm-detail-item__label">{item.label}</span>
                      <span className="umkm-detail-item__value">{item.value}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="umkm-section__btn">
              <MessageCircle size={18} />
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
