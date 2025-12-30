// import { useState } from "react";

export function ShowTodo({ records, hanldeStatus, handleDelete }) {
  let pendingRecords = records.filter((record) => record.status === "pending");

  //getting task with completed status
  let completedRecords = records.filter(
    (record) => record.status === "completed"
  );

  return (
    <>
      <div className="pendingtask-container">
        <h2>Pending Tasks</h2>
        <ul className="pendingtask-lists">
          {pendingRecords.map((record) => (
            <li key={record.id}>
              <div className="data">
                <h3>{record.name}</h3>
                <p className="info" style={{ lineHeight: "1.5" }}>
                  {record.description}
                </p>
              </div>
              <div className="del-compl-buttons">
                <button
                  className="delete-button"
                  onClick={() => handleDelete(record.id)}
                >
                  <i className="fa-regular fa-circle-xmark"></i>
                </button>
                <button
                  className="completed-button"
                  onClick={() => hanldeStatus(record.id)}
                >
                  <i className="fa-regular fa-circle-check"></i>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="completedtask-container">
        <h2>completed task</h2>
        <ul className="completedtask-lists">
          {completedRecords.map((record) => (
            <li key={record.id}>
              <div className="data">
                <h3>{record.name}</h3>
                <p className="info" style={{ lineHeight: "1.5" }}>
                  {record.description}
                </p>
              </div>
              <div className="del-compl-buttons">
                <button
                  onClick={() => handleDelete(record.id)} //event handling
                  className="delete-button"
                >
                  <i className="fa-regular fa-circle-xmark"></i>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
