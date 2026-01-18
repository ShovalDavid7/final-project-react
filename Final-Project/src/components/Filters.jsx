
function Filters({ filter, setFilter }) {
  return (
    <div className="filters">
      <button
        className={`filterBtn ${filter === "all" ? "active" : ""}`}
        onClick={() => setFilter("all")}
      >
        All
      </button>

      <button
        className={`filterBtn ${filter === "active" ? "active" : ""}`}
        onClick={() => setFilter("active")}
      >
        Active
      </button>

      <button
        className={`filterBtn ${filter === "completed" ? "active" : ""}`}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
    </div>
  );
}

export default Filters;
