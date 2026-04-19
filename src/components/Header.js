import { useEffect, useState } from 'react'
import  { Link } from 'react-router-dom';
import "./Header.css";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

    return (
        <header className={`header fase-down ${scrolled ? "scrolled" : ""}`}>
            <h1>Studio70</h1>

            <nav className="nav">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/products" className="nav-link">Produits</Link>
                <Link to="/Panier" className="nav-link">Panier</Link>
                <Link to="/contact" className="nav-link">Contact</Link>
            </nav>
        </header>
    );
}

export default Header;