import { useState } from "react";
import { FarAwayContext } from "./context";

export function ContextProvider({ children }) {
  const [records, setRecords] = useState([]);

  function handleDelete(recordId) {
    setRecords((records) => records.filter((record) => record.id !== recordId));
  }

  function addItem(item) {
    setRecords((records) => [...records, item]);
  }

  function handleStatus(recordId) {
    setRecords((records) =>
      records.map((record) =>
        record.id === recordId
          ? { ...record, isPacked: !record.isPacked }
          : record
      )
    );
  }

  return (
    <>
      <FarAwayContext.Provider
        value={{ records, setRecords, handleDelete, handleStatus, addItem }}
      >
        {children}
      </FarAwayContext.Provider>
    </>
  );
}
