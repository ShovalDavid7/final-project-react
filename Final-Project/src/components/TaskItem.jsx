
function TaskItem({
  task,
  editingId,
  editText,
  setEditText,
  startEdit,
  cancelEdit,
  saveEdit,
  toggleTask,
  deleteTask,
}) {
  const isEditing = editingId === task.id;

  return (
    <li className="item itemRow popIn">
      {isEditing ? (
        <input
          className="editInput"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit(task.id);
            if (e.key === "Escape") cancelEdit();
          }}
          autoFocus
        />
      ) : (
        <span className={`taskText ${task.done ? "done" : ""}`}>
          {task.text}
        </span>
      )}

      <div className="actions">
        {!isEditing && (
          <button
            className={`doneBtn ${task.done ? "isDone" : ""}`}
            onClick={() => toggleTask(task.id)}
            title={task.done ? "Mark as active" : "Mark as done"}
          >
            {task.done ? "Undo" : "Done"}
          </button>
        )}

        {isEditing ? (
          <>
            <button className="ghostBtn" onClick={() => saveEdit(task.id)}>
              Save
            </button>
            <button className="ghostBtn" onClick={cancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="ghostBtn" onClick={() => startEdit(task)}>
              Edit
            </button>
            <button className="deleteBtn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TaskItem;
