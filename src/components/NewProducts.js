import "./NewProducts.css";

function NewProducts() {
  const products = [
    {
      id: 1,
      title: "Jardinière à poser avec treillis",
      price: 109.99,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      badge: "Nouveauté"
    },
    {
      id: 2,
      title: "Jardinière verte avec treillis",
      price: 119.99,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      badge: "Nouveauté"
    },
    {
      id: 3,
      title: "Table repas extensible",
      price: 269,
      oldPrice: 319,
      image: "https://images.unsplash.com/photo-1615873968403-89e068629265",
      badge: "Promo"
    },
    {
      id: 4,
      title: "Meuble salle de bain suspendu",
      price: 449.99,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      badge: "Nouveauté"
    }
  ];

  return (
    <section className="new-products">
      <h2>Nouveautés</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">

            {/* IMAGE */}
            <div className="image-container">
              <img src={product.image} alt={product.title} />

              {/* BADGE */}
              <span className="badge">{product.badge}</span>
            </div>

            {/* INFOS */}
            <div className="product-info">
              <p className="product-title">{product.title}</p>

              <div className="price">
                <span className="current-price">
                  {product.price} €
                </span>

                {product.oldPrice && (
                  <span className="old-price">
                    {product.oldPrice} €
                  </span>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* BOUTON */}
      <button className="view-more">
        Voir toutes les nouveautés
      </button>
    </section>
  );
}

export default NewProducts;