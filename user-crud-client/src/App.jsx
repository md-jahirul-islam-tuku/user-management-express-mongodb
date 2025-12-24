import { useEffect, useState } from "react";
import "./App.css";
import { Link } from "react-router-dom";

function App() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);
  const handleForm = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = { name, email };
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        newUser._id = data.insertedId;
        const newUsers = [...users, newUser];
        setUsers(newUsers);
      });
    e.target.reset();
  };
  const handleDeleteUser = (id) => {
    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.deletedCount) {
          const remainData = users.filter((item) => item._id !== id);
          setUsers(remainData);
        }
      });
  };
  return (
    <>
      <h1>User Management CRUD</h1>
      <div>
        <form onSubmit={handleForm}>
          <input type="text" name="name" placeholder="name" />
          <br />
          <input type="email" name="email" placeholder="email" />
          <br />
          <input type="submit" value="Add user" />
        </form>
      </div>
      <div>
        {users.map((user) => (
          <p key={user._id}>
            {user.name} : {user.email}{" "}
            <Link to={`/update/${user._id}`}>Edit</Link>{" "}
            <button onClick={() => handleDeleteUser(user._id)}>X</button>
          </p>
        ))}
      </div>
    </>
  );
}

export default App;
