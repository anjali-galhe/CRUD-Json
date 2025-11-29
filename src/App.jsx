import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

   const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      fetch(`http://localhost:5000/users/${editId}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => {
        setUsers(users.map(u =>
          u.id === editId ? { id: editId, ...form } : u
        ));
        setEditId(null);
        setForm({ name: "", email: "" });
      });
    } else {
      fetch("http://localhost:5000/users", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      })
        .then(res => res.json())
        .then(newUser => {
          setUsers([...users, newUser]);
          setForm({ name: "", email: "" });
        });
    }
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setForm({ name: user.name, email: user.email });
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    }).then(() => {
      setUsers(users.filter(u => u.id !== id));
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  return (
  <div className="main-wrapper">
    <div className="container">

      <h2>{editId ? "Edit User" : "Add User"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      <hr />

      <h2>USER LIST</h2>

      {users.map(user => (
        <div className="user-card" key={user.id}>
          <span>{user.name} — {user.email}</span>
          <div>
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user.id)}>Delete</button>
          </div>
        </div>
      ))}

    </div>
  </div>
);



}

export default App;
