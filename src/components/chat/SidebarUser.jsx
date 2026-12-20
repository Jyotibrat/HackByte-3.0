// ─────────────────────────────────────────────────────────────────────────────
// SidebarUser.jsx — User profile area at the bottom of the sidebar
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";
import { useAuth } from "../../context/AuthContext";

function getInitials(user) {
  if (!user) return "F";
  if (user.name) {
    return user.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  }
  if (user.email) return user.email[0].toUpperCase();
  return "F";
}

function getDisplayName(user) {
  if (!user) return "Guest";
  return user.name || user.email || "Flanora User";
}

export default function SidebarUser() {
  const { user } = useAuth();

  return (
    <div className="flanora-sidebar-user">
      <div className="flanora-sidebar-user-card">
        <div className="flanora-sidebar-user-avatar">
          {user?.picture ? (
            <img src={user.picture} alt={getDisplayName(user)} />
          ) : (
            getInitials(user)
          )}
        </div>
        <div className="flanora-sidebar-user-info">
          <div className="flanora-sidebar-user-name">{getDisplayName(user)}</div>
          <div className="flanora-sidebar-user-plan">Free Plan</div>
        </div>
      </div>
    </div>
  );
}
