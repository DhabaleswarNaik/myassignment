import React from "react";

function DisplayProfile({ name, email, bio }) {
  return (
    <div className="card text-center mt-4 shadow-sm">
      <div className="card-body">
        <h4 className="card-title">{name}</h4>
        <h6 className="card-subtitle mb-2 text-muted">{email}</h6>
        <p className="card-text">{bio}</p>
      </div>
    </div>
  );
}

export default DisplayProfile;
