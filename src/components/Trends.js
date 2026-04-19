import "./Trends.css";

function Trends() {
    const trends = [
        {
            id: 1,
            title: "Brown Reflection",
            image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
        },
        {
            id: 2, 
            title: "Candy Coast",
            image: "https://images.unsplash.com/photo-1618220179428-22790b461013"
        },
        {
            id: 3,
            title: "Red Theory",
            image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed"
        }
    ];

    return (
        <section className="trends">
            <h2>Les tendances du moment</h2>

            <div className="trends-grid">
                {trends.map((trend, index) => (
                    <div key={index} className='trend-card'>
                        <img src={trend.image} alt={trend.title} />

                        <div className="overlay">
                            <h3>{trend.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Trends;