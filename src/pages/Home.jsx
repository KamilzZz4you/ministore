import React from 'react';
// 1. Pastikan path import ke file products.json kamu sudah benar
import products from '../data/products.json'; 

function Home({ onAddToCart }) {
  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Katalog Produk</p>
        <h1>Saran Terbaik Untuk Anda</h1>
      </div>

      <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', padding: '20px 0' }}>
        {products.map((product) => (
          <div key={product.id} className="product-card" style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#fff' }}>
            <div>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '6px' }} />
              <h3 style={{ margin: '10px 0 5px 0', fontSize: '16px' }}>{product.name}</h3>
              <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 10px 0' }}>{product.description}</p>
              
              {/* Menampilkan informasi sisa stok untuk pembeli */}
              <p style={{ fontSize: '12px', color: product.stock <= 3 ? '#dc2626' : '#10b981', fontWeight: '500' }}>
                Stok tersedia: {product.stock} pcs
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
              <strong style={{ fontSize: '16px' }}>
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price)}
              </strong>
              
              {/* 2. CRITICAL PART: Pastikan kamu mengirim `product` secara utuh di sini */}
              <button
                type="button"
                onClick={() => onAddToCart(product)} 
                style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
              >
                + Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Home;