import React, { useState, useEffect } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [error, setError] = useState(null);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [search, setSearch] = useState("");

  // Fetch users data from API
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setListOfUser(res.data))
      .catch(err => setError(err));
  }, []);

  // Add a new user
  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;

    axios.post("https://jsonplaceholder.typicode.com/users", newUser)
      .then(res => {
        setListOfUser([res.data, ...listOfUser]);
        setNewUser({ name: "", email: "" });
      })
      .catch(err => console.log(err));
  };

  // Filter users by search input
  const filteredUsers = listOfUser.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Users List</h1>

      {error && <p className="text-danger text-center">{error.message}</p>}

      {/* Form to add a new user */}
      <form className="mb-4" onSubmit={handleAddUser}>
        <div className="row g-2">
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              value={newUser.name}
              onChange={e => setNewUser({ ...newUser, name: e.target.value })}
            />
          </div>
          <div className="col-md-5">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={newUser.email}
              onChange={e => setNewUser({ ...newUser, email: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-success w-100" type="submit">Add</button>
          </div>
        </div>
      </form>

      {/* Search box */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Users list */}
      <div className="row">
        {filteredUsers.map(user => (
          <div className="col-md-4 mb-4" key={user.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{user.name}</h5>
                <p className="card-text"><strong>Email:</strong> {user.email}</p>
                {user.company && <p className="card-text"><strong>Company:</strong> {user.company.name}</p>}
                <a href={`mailto:${user.email}`} className="btn btn-primary btn-sm">Contact</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
