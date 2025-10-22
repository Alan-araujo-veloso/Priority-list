import React, { useState } from "react";

export default function PriorityListApp() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [editingDate, setEditingDate] = useState("");

  function handleAdd() {
    if (!name.trim() || !date.trim()) return;
    setTasks([...tasks, { id: Date.now(), name, date }]);
    setName("");
    setDate("");
  }

  function handleDelete(id) {
    setTasks(tasks.filter((item) => item.id !== id));
  }

  function handleEdit(id) {
    const task = tasks.find((t) => t.id === id);
    setEditingId(id);
    setEditingName(task.name);
    setEditingDate(task.date);
  }

  function handleSave() {
    setTasks(
      tasks.map((item) =>
        item.id === editingId
          ? { ...item, name: editingName, date: editingDate }
          : item
      )
    );
    setEditingId(null);
    setEditingName("");
    setEditingDate("");
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Nome ou Tarefa"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        placeholder="Data (Ex: Quinta-feira, 15/01/2025)"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button onClick={handleAdd}>Adicionar</button>

      <ul style={{ marginTop: "20px" }}>
        {tasks.length === 0 && <p>Nenhuma tarefa</p>}
        {tasks.map((item) => (
          <li key={item.id} style={{ marginBottom: "10px" }}>
            {editingId === item.id ? (
              <>
                <input
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  style={{ marginRight: "10px" }}
                />
                <input
                  value={editingDate}
                  onChange={(e) => setEditingDate(e.target.value)}
                  style={{ marginRight: "10px" }}
                />
                <button className="botao-personalizado" onClick={handleSave}>Salvar</button>
              </>
            ) : (
              <>
                {item.name} — {item.date}
                <button className="botao-personalizado" 
                  onClick={() => handleEdit(item.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Editar
                </button>
                <button className="botao-personalizado" 
                  onClick={() => handleDelete(item.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Excluir
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
