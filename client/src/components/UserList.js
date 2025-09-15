import React, { useState, useEffect } from "react";
import { userAPI } from "../services/api";
import UserCard from "./UserCard";
import UserForm from "./UserForm";
import "./UserList.css";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getAllUsers();
      setUsers(response.data.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch users");
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (userData) => {
    try {
      const response = await userAPI.createUser(userData);
      setUsers([...users, response.data.data]);
      setShowForm(false);
      setError(null);
    } catch (err) {
      setError("Failed to create user");
      console.error("Error creating user:", err);
    }
  };

  const handleUpdateUser = async (id, userData) => {
    try {
      const response = await userAPI.updateUser(id, userData);
      setUsers(
        users.map((user) => (user._id === id ? response.data.data : user))
      );
      setEditingUser(null);
      setError(null);
    } catch (err) {
      setError("Failed to update user");
      console.error("Error updating user:", err);
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await userAPI.deleteUser(id);
        setUsers(users.filter((user) => user._id !== id));
        setError(null);
      } catch (err) {
        setError("Failed to delete user");
        console.error("Error deleting user:", err);
      }
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <div className="header">
        <h1>User Management System</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          Add New User
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {showForm && (
        <UserForm
          user={editingUser}
          onSubmit={
            editingUser
              ? (userData) => handleUpdateUser(editingUser._id, userData)
              : handleCreateUser
          }
          onCancel={handleCancelEdit}
        />
      )}

      <div className="users-grid">
        {users.length === 0 ? (
          <div className="no-users">
            <p>No users found. Add your first user!</p>
          </div>
        ) : (
          users.map((user) => (
            <UserCard
              key={user._id}
              user={user}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default UserList;
