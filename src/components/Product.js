import { useState } from "react";
import "./Product.css";

function Product() {

  const productsData = [
    {
      id: 1,
      name: "Canapé moderne",
      price: 499,
      category: "Salon",
      type: "Canapé",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc"
    },
    {
      id: 2,
      name: "Table en bois",
      price: 299,
      category: "Salle à manger",
      type: "Table",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    {
      id: 3,
      name: "Chaise design",
      price: 99,
      category: "Salle à manger",
      type: "Chaise",
      image: "https://images.unsplash.com/photo-1582582621959-48d27397dc69"
    },
    {
      id: 4,
      name: "Lit confortable",
      price: 699,
      category: "Chambre",
      type: "Lit",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
    },
    {
      id: 5,
      name: "Fauteuil vintage",
      price: 199,
      category: "Salon",
      type: "Fauteuil",
      image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
    },
    {
      id: 6,
      name: "Lampe moderne",
      price: 89,
      category: "Décoration",
      type: "Luminaire",
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"
    }
  ];

  const [filter, setFilter] = useState("all");

  const filteredProducts =
    filter === "all"
      ? productsData
      : productsData.filter(
          (p) => p.category === filter || p.type === filter
        );

  return (
    <div className="products-page">

      <h1>Nos produits</h1>

      {/* FILTRES */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>Tous</button>
        <button onClick={() => setFilter("Salon")}>Salon</button>
        <button onClick={() => setFilter("Chambre")}>Chambre</button>
        <button onClick={() => setFilter("Table")}>Table</button>
        <button onClick={() => setFilter("Canapé")}>Canapé</button>
        <button onClick={() => setFilter("Chaise")}>Chaise</button>
      </div>

      {/* PRODUITS */}
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>
            <p className="price">{product.price} €</p>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Product;