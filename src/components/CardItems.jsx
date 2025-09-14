import React from "react";
import { useDispatch } from "react-redux";
import { incrementItem, decrementItem, removeItem } from "../redux/cartSlices";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.img} alt={item.name} className="cart-thumb" />
      <div className="cart-details">
        <h4>{item.name}</h4>
        <p>Unit price: ${item.price.toFixed(2)}</p>
        <div className="cart-controls">
          <button onClick={() => dispatch(decrementItem(item.id))}>-</button>
          <span className="qty">{item.quantity}</span>
          <button onClick={() => dispatch(incrementItem(item.id))}>+</button>
          <button onClick={() => dispatch(removeItem(item.id))} className="del">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
