import React, { useMemo } from "react";
import plants from "../data/plants";
import PlantCard from "../components/PlantCard";

export default function Products() {
  const categories = useMemo(() => {
    const set = new Set(plants.map((p) => p.category));
    return Array.from(set);
  }, []);

  return (
    <div className="products-page">
      <h2>Plant Store</h2>
      <div className="categories">
        {categories.map((cat) => (
          <section key={cat} className="category">
            <h3>{cat}</h3>
            <div className="grid">
              {plants
                .filter((p) => p.category === cat)
                .map((p) => (
                  <PlantCard key={p.id} plant={p} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
