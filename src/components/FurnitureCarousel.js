import { useState } from "react";
import "./FurnitureCarousel.css";

function FurnitureCarousel() {
  const products = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
      title: "Canapé rétro orange",
      description: "Un canapé chaleureux au style seventies assumé."
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      title: "Salon vintage",
      description: "Des matières naturelles et des teintes enveloppantes."
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
      title: "Fauteuil design",
      description: "Le confort et le caractère d’un intérieur des années 70."
    },
     {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
      title: "Fauteuil design",
      description: "Le confort et le caractère d’un intérieur des années 70."
    },
     {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
      title: "Fauteuil design",
      description: "Le confort et le caractère d’un intérieur des années 70."
    }, {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
      title: "Fauteuil design",
      description: "Le confort et le caractère d’un intérieur des années 70."
    }
  ];
  const [startIndex, setStartIndex] = useState(0);

  const visibleItems = products.slice(startIndex, startIndex + 4);

  const next = () => {
    if (startIndex + 4 < products.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const prev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <section className="carousel-section">
      <h2>Nos meubles</h2>

      <div className="carousel-wrapper">
        <button onClick={prev} className="carousel-btn">←</button>

        <div className="carousel-grid">
          {visibleItems.map((item) => (
            <div key={item.id} className="card">
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>

        <button onClick={next} className="carousel-btn">→</button>
      </div>
    </section>
  );
}

export default FurnitureCarousel;



