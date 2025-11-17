import React, { useState } from "react";
import DisplayProfile from "./DisplayProfile";
import "bootstrap/dist/css/bootstrap.min.css";

function UserProfile() {
  const [user, setUser] = useState({
    name: "Om Naik",
    email: "omnaik@example.com",
    bio: "Aspiring Data Engineer & Cloud ML Enthusiast."
  });

  const [isEditing, setIsEditing] = useState(false);
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div>
      <h3 className="text-center mb-4">User Profile</h3>

      {isEditing ? (
        <div className="card p-4 shadow-sm">
          <div className="form-group mb-3">
            <label>Name</label>
            <input type="text" name="name"  value={user.name} onChange={handleChange} className="form-control" />
          </div>

          <div className="form-group mb-3">
            <label>Email</label>
            <input type="email" name="email" value={user.email} onChange={handleChange} className="form-control" />
          </div>

          <div className="form-group mb-3">
            <label>Bio</label>
            <textarea name="bio" value={user.bio} onChange={handleChange} className="form-control"></textarea>
          </div>

          <button className="btn btn-primary" onClick={toggleEdit}>
            Save
          </button>
        </div>
      ) : (
        <>
          <DisplayProfile name={user.name} email={user.email} bio={user.bio} />
          <div className="text-center mt-3">
            <button className="btn btn-secondary" onClick={toggleEdit}>
              Edit Profile
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default UserProfile;
