import { useState } from "react";
import { ShowTodo } from "./ShowTodo";

export function AddTodo() {
  const [name, setName] = useState("");

  const handleName = (event) => {
    setName(event.target.value);
  };

  const [description, setDescription] = useState("");

  const handleDescription = (event) => {
    setDescription(event.target.value);
  };

  //state to set final records
  const [records, setRecords] = useState([]);

  //function to handle the form submition
  const handleFormSubmition = (event) => {
    event.preventDefault();
    const data = {
      id: Date.now(),
      name,
      description,
      status: "pending",
    };
    setRecords((records) => [...records, data]);
    setName("");
    setDescription("");
  };

  function hanldeStatus(recordId) {
    setRecords((records) =>
      records.map((record) =>
        record.id === recordId ? { ...record, status: "completed" } : record
      )
    );
  }

  function handleDelete(id) {
    setRecords((records) => records.filter((record) => record.id !== id));
  }
  return (
    <>
      <div className="addtask-container">
        <h1>Add Task</h1>
        <p className="info">Enter name and description of the task</p>
        {/* form to get input from user */}
        <form onSubmit={handleFormSubmition}>
          <label htmlFor="name">Name</label>
          <input
            required
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name "
            value={name}
            onChange={handleName}
          />
          <label htmlFor="description">Description</label>
          <input
            required
            type="text"
            name="description"
            id="description"
            placeholder="Enter task description"
            value={description}
            onChange={handleDescription}
          />
          <button>Add</button>
        </form>
      </div>

      <ShowTodo
        records={records}
        setRecords={setRecords}
        hanldeStatus={hanldeStatus}
        handleDelete={handleDelete}
      />
    </>
  );
}
