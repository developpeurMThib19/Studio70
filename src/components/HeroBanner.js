import { Link } from 'react-router-dom';
import "./HeroBanner.css";

function HeroBanner() {
    return (
        <section className="hero">
            <div className="hero-overlay">
                <div className="hero-content fase-up">
                    <p className="hero-subtitle">Collection rétro • mobilier chaleureux</p>
                    <h2 className="hero-title">Le meuble vintage inspiré des années 70</h2>
                    <p className="hero-text">Découvrez des pièces uniques aux tons chauds, aux lignes courbes et au charme intemporel pour sublimer votre intérieur.</p>

                    <div className="hero-buttons">
                        <Link to="/products" className="hero-btn primary">Découvrir nos pièces</Link>
                        <Link to="/products" className="hero-btn secondary">Voir la collection </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroBanner;