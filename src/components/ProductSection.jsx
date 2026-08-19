import { products } from '../data/products';
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';
import '../styles/products.css';

export default function ProductSection() {
  return (
    <section className="product-section" id="products">
      <div className="site-container">
        <div className="product-section__header">
          <SectionHeading
            label="PRODUK UNGGULAN"
            title={
              <>
                Produk Favorit
                <br />
                Singkong Keju O-3
              </>
            }
            desc="Temukan berbagai olahan makanan tradisional berbahan dasar singkong yang dibuat menggunakan bahan berkualitas tanpa bahan pengawet sehingga menghasilkan rasa yang lezat dan bergizi."
            linkText="Lihat Semua Menu"
            linkHref="#products"
          />
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
