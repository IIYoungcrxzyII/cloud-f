import React from "react";
import "./UserCard.css";

const UserCard = ({ user, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="user-card">
      <div className="user-avatar">
        <span>{user.name.charAt(0).toUpperCase()}</span>
      </div>

      <div className="user-info">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-email">{user.email}</p>
        {user.age && <p className="user-age">Age: {user.age}</p>}
        <p className="user-created">Created: {formatDate(user.createdAt)}</p>
      </div>

      <div className="user-actions">
        <button
          className="btn btn-edit"
          onClick={() => onEdit(user)}
          title="Edit user"
        >
          ✏️
        </button>
        <button
          className="btn btn-delete"
          onClick={() => onDelete(user._id)}
          title="Delete user"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default UserCard;
