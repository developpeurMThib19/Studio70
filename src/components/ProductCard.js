function ProduitCard({ product }) {
    return (
        <div style={StyleSheet.card}>
            <img src={product.image} alt={product.name} style={StyleSheet.image} />

            <h3>{product.name}</h3>
            <p>{product.price.toFixed(2)} € </p>
            <button>Acheter</button>
        </div>
    );
}

const styles = {
    cords: {
        border: '1px solid #ddd',
        padding: '10px',
        width: "200px",
    },
    image: {
        width: '100%'
    }
};

export default ProduitCard;