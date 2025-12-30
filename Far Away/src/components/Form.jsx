import { useContext, useState } from "react";
import { FarAwayContext } from "../context/context";

export function Form() {
  const { addItem } = useContext(FarAwayContext);
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");

  function handleQuantity(event) {
    setQuantity(Number(event.target.value));
  }
  function handleDescription(event) {
    setDescription(event.target.value);
  }
  function handleSubmit(event) {
    event.preventDefault();
    const item = {
      id: Date.now(),
      quantity,
      description,
      isPacked: false,
    };
    addItem(item);
    setQuantity(1);
    setDescription("");
  }
  return (
    <form onSubmit={handleSubmit} className="form">
      <h1 className="form-title">What do you need for your 😍 trip?</h1>
      <select className="select" value={quantity} onChange={handleQuantity}>
        {Array.from({ length: 20 }, (_, index) => index + 1).map(
          (item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          )
        )}
      </select>
      <input
        type="text"
        value={description}
        onChange={handleDescription}
        className="input"
        required
      />
      <button className="btn">Add</button>
    </form>
  );
}
