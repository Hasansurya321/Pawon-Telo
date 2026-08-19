import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/config';

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card__image">
        <img src={product.image} alt={product.name} className="product-card__img" loading="lazy" decoding="async" />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__status">
          <span className="product-card__status-dot" />
          <span>{product.status}</span>
        </div>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="product-card__btn">
          <MessageCircle size={16} />
          Pesan Sekarang
        </a>
      </div>
    </div>
  );
}
