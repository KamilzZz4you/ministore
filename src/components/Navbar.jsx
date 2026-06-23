function Navbar({ activePage, totalItems, onNavigate }) {
  return (
    <header className="navbar">
      <button
        className="brand-button"
        type="button"
        onClick={() => onNavigate('home')}
      >
        Alan Computer
      </button>

      <nav className="nav-actions" aria-label="Primary navigation">
        <button
          className={activePage === 'home' ? 'nav-button active' : 'nav-button'}
          type="button"
          onClick={() => onNavigate('home')}
        >
          Home
        </button>
        <button
          className={activePage === 'cart' ? 'nav-button active' : 'nav-button'}
          type="button"
          onClick={() => onNavigate('cart')}
        >
          Cart
          <span className="cart-badge">{totalItems}</span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
