
function AddTask({ newTask, setNewTask, addTask }) {
  return (
    <div className="addRow">
      <input
        type="text"
        placeholder="Add a new task..."
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTask();
        }}
      />
      <button className="btn" onClick={addTask}>
        Add
      </button>
    </div>
  );
}

export default AddTask;
