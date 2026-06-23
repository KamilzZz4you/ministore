import { useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Cart from './pages/Cart.jsx';
import Home from './pages/Home.jsx';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [cartItems, setCartItems] = useState([]);

  // 1. UPDATE: Menambahkan validasi batas stok saat klik "+ Add to Cart" di Home
  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        // Cek jika jumlah di keranjang sudah mencapai atau melebihi stok yang ada
        if (existingItem.quantity >= product.stock) {
          alert(`Maaf, stok tidak mencukupi. Maksimal pembelian untuk ${product.name} adalah ${product.stock} pcs.`);
          return currentItems; // Kembalikan data lama tanpa menambah quantity
        }

        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      // Jika produk baru ditambahkan tapi stoknya ternyata 0 (habis)
      if (product.stock <= 0) {
        alert(`Maaf, produk ${product.name} sedang habis.`);
        return currentItems;
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  };

  // 2. UPDATE: Menambahkan validasi batas stok saat menekan tombol "+" di halaman Cart
  const updateQuantity = (productId, amount) => {
    setCartItems((currentItems) => {
      let limitExceeded = false;
      let targetItemName = '';
      let maxStock = 0;

      const updatedItems = currentItems.map((item) => {
        if (item.id === productId) {
          const newQuantity = item.quantity + amount;

          // Cek jika user menekan "+" (amount adalah 1) dan melebihi batas stok item tersebut
          if (amount > 0 && newQuantity > item.stock) {
            limitExceeded = true;
            targetItemName = item.name;
            maxStock = item.stock;
            return item; // Tetapkan quantity yang sekarang, jangan ditambah
          }

          // Jika kuantitas turun ke 0 atau kurang, ganti jadi null untuk dihapus
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
        }
        return item;
      });

      // Tampilkan alert jika pembeli mencoba menambah melampaui batas stok
      if (limitExceeded) {
        alert(`Maksimal batas stok untuk ${targetItemName} tercapai (${maxStock} pcs).`);
        return currentItems;
      }

      return updatedItems.filter(Boolean); // Menghapus item yang bernilai null dari keranjang
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    );
  };

  const totalItems = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const totalPrice = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
    [cartItems],
  );

  return (
    <div className="app">
      <Navbar
        activePage={activePage}
        totalItems={totalItems}
        onNavigate={setActivePage}
      />

      <main>
        {activePage === 'home' ? (
          <Home onAddToCart={addToCart} />
        ) : (
          <Cart
            cartItems={cartItems}
            totalItems={totalItems}
            totalPrice={totalPrice}
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
            onContinueShopping={() => setActivePage('home')}
          />
        )}
      </main>
    </div>
  );
}

export default App;