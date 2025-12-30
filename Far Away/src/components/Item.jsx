import { useContext } from "react";
import { FarAwayContext } from "../context/context";

export function Item({ record }) {
  const { handleDelete, handleStatus } = useContext(FarAwayContext);
  return (
    <li className="list-item">
      <input
        className="checkbox"
        type="checkbox"
        onChange={() => handleStatus(record.id)}
      />
      <span className={`item-text ${record.isPacked ? "packed" : ""}`}>
        {record.quantity}
        {record.description}
      </span>
      <button onClick={() => handleDelete(record.id)} className="delete-btn">
        ❌
      </button>
    </li>
  );
}
