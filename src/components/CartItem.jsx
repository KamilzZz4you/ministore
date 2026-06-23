import React from 'react';

function CartItem({ item, onUpdateQuantity, onRemoveFromCart }) {
  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(item.price * item.quantity);

  return (
    <div className="cart-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #e5e7eb' }}>
      
      {/* Product Details */}
      <div className="item-details">
        <h3>{item.name}</h3>
        <p style={{ color: '#6b7280', margin: '4px 0 0 0' }}>
          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.price)} each
        </p>
      </div>

      {/* + and - Quantity Selector */}
      <div className="quantity-controls" style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: '6px', overflow: 'hidden' }}>
        <button 
          type="button"
          onClick={() => onUpdateQuantity(item.id, -1)}
          style={{ padding: '6px 12px', border: 'none', background: '#f3f4f6', cursor: 'pointer', fontWeight: 'bold' }}
        >
          -
        </button>
        <span style={{ padding: '0 12px', fontWeight: '600', minWidth: '20px', textAlign: 'center' }}>
          {item.quantity}
        </span>
        
        {/* MODIFIKASI DISINI: Menambahkan efek disabled jika quantity >= stock */}
        <button 
          type="button"
          onClick={() => onUpdateQuantity(item.id, 1)}
          disabled={item.quantity >= item.stock} 
          style={{ 
            padding: '6px 12px', 
            border: 'none', 
            background: item.quantity >= item.stock ? '#e5e7eb' : '#f3f4f6', 
            cursor: item.quantity >= item.stock ? 'not-allowed' : 'pointer', 
            fontWeight: 'bold',
            color: item.quantity >= item.stock ? '#9ca3af' : '#000'
          }}
        >
          +
        </button>
      </div>

      {/* Subtotal and Remove Button */}
      <div style={{ textAlign: 'right' }}>
        <strong style={{ display: 'block', marginBottom: '4px' }}>{formattedPrice}</strong>
        <button 
          type="button" 
          onClick={() => onRemoveFromCart(item.id)} 
          style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', padding: 0 }}
        >
          Remove
        </button>
      </div>
      
    </div>
  );
}

export default CartItem;