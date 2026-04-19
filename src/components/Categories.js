import "./Categories.css"
import { SofaIcon, TableIcon, ChairIcon, ArmchairIcon, BedIcon, BuffetIcon, DeskIcon, LampIcon, DecoIcon, TvStandIcon, DresserIcon, ShelfIcon } from "./icons";
function Categories() {
    const categories = [
        { id: 1, name: "Canapé", icon: <SofaIcon /> },
        { id: 2, name: "Table", icon: <TableIcon /> },
        { id: 3, name: "Chaise", icon: <ChairIcon /> },
        { id: 4, name: "Fauteuil", icon: <ArmchairIcon /> },
        { id: 5, name: "Lit", icon: <BedIcon /> },
        { id: 6, name: "Buffet", icon: <BuffetIcon /> },
        { id: 7, name: "Bureau", icon: <DeskIcon /> },
        { id: 8, name: "Luminaire", icon: <LampIcon /> },
        { id: 9, name: "Décoration", icon: <DecoIcon /> },
        { id: 10, name: "Meuble TV", icon: <TvStandIcon /> },
        { id: 11, name: "Commode", icon: <DresserIcon /> },
        { id: 12, name: "Étagère", icon: <ShelfIcon /> },
  ];

  return (
    <section className="categories">
        <h2>Nos rayons </h2>

        <div className="categories-grid">
            {categories.map((cat, index) => (
                <div key={index} className="category-card">
                    <div className="icon">{cat.icon} </div>
                    <p>{cat.name}</p>
                </div>
            ))}
        </div>
    </section>
  );
}

export default Categories;