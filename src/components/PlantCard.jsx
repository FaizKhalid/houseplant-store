import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/cartSlices";

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const inCart = useSelector((state) => !!state.cart.items[plant.id]);

  function handleAdd() {
    dispatch(addItem(plant));
  }

  return (
    <div className="plant-card">
      <img src={plant.img} alt={plant.name} className="thumb" />
      <h3>{plant.name}</h3>
      <p className="price">${plant.price.toFixed(2)}</p>
      <button onClick={handleAdd} disabled={inCart} className="add-btn">
        {inCart ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}
