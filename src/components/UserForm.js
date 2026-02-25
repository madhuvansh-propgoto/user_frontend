import React, { useState, useEffect } from "react";
import axios from "axios";

function UserForm({
  fetchUsers,
  editingUser,
  setEditingUser,
  setShowModal,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    company: "",
    isactive: true,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) {
      setForm(editingUser);
    }
  }, [editingUser]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";
    if (!form.email) newErrors.email = "Email is required";
    if (!form.age) newErrors.age = "Age is required";
    if (!form.gender) newErrors.gender = "Gender is required";
    if (!form.company) newErrors.company = "Company is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingUser) {
      await axios.put(
        `http://localhost:5000/users/${editingUser.uuid}`,
        form
      );
    } else {
      await axios.post("http://localhost:5000/users", form);
    }

    fetchUsers();
    setShowModal(false);
    setEditingUser(null);
    setErrors({});
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{editingUser ? "Edit User" : "Add User"}</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <div className="error-text">{errors.name}</div>}

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <div className="error-text">{errors.email}</div>}

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
          />
          {errors.age && <div className="error-text">{errors.age}</div>}

          <input
            name="gender"
            placeholder="Gender"
            value={form.gender}
            onChange={handleChange}
          />
          {errors.gender && <div className="error-text">{errors.gender}</div>}

          <input
            name="company"
            placeholder="Company"
            value={form.company}
            onChange={handleChange}
          />
          {errors.company && (
            <div className="error-text">{errors.company}</div>
          )}

          <button type="submit">
            {editingUser ? "Update User" : "Add User"}
          </button>

          <button
            type="button"
            className="close-btn"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;