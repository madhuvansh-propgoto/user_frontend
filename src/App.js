import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import Pagination from "./components/Pagination";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const limit = 5;

  const fetchUsers = async (page = 1) => {
    const res = await axios.get(
      `http://localhost:5000/users?page=${page}&limit=${limit}`
    );
    // console.log("API RESPONSE:", res.data.users);
    setUsers(res.data.users);
    setTotalPages(res.data.totalPages);
    setCurrentPage(res.data.currentPage);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/users/${id}`);
    fetchUsers(currentPage);
  };

  const openAddModal = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  return (
    <div className="app-container">
      <h2>User Management</h2>

      <button className="add-btn" onClick={openAddModal}>
        + Add User
      </button>

      {showModal && (
        <UserForm
          fetchUsers={fetchUsers}
          editingUser={editingUser}
          setEditingUser={setEditingUser}
          setShowModal={setShowModal}
        />
      )}

      <UserList
        users={users}
        deleteUser={deleteUser}
        setEditingUser={openEditModal}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        fetchUsers={fetchUsers}
      />
    </div>
  );
}

export default App; 