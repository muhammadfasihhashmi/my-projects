import { useContext, useState } from "react";
import { Item } from "./Item";
import { FarAwayContext } from "../context/context";

export function PackingList() {
  const { records, setRecords } = useContext(FarAwayContext);

  const [sortBy, setSortBy] = useState("");

  let sortedRecords = records;

  if (sortBy === "input") {
    sortedRecords = records;
  }
  if (sortBy === "description") {
    sortedRecords = records
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  }
  if (sortBy === "packed") {
    sortedRecords = records
      .slice()
      .sort((a, b) => Number(a.isPacked) - Number(b.isPacked));
  }
  return (
    <>
      <div className="list-container">
        <ul className="list">
          {sortedRecords.map((record) => (
            <Item key={record.id} record={record} />
          ))}
        </ul>
      </div>
      <div className="controls">
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="input">By default </option>
          <option value="description">By description</option>
          <option value="packed">By packed status</option>
        </select>
        <button className="clear-button" onClick={() => setRecords([])}>
          Clear
        </button>
      </div>
    </>
  );
}
