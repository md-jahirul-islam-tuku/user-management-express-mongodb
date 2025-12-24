import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";

const Update = () => {
  const [modifiedUser, setModifiedUser] = useState({});
  const user = useLoaderData();
  const handleForm = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = { name, email };
    fetch(`http://localhost:3000/users/${user._id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        data.modifiedCount ? setModifiedUser(newUser) : setModifiedUser({});
        console.log(data);
      });
  };
  return (
    <div>
      <h1>Update the user</h1>
      <form onSubmit={handleForm}>
        <input
          type="text"
          name="name"
          defaultValue={modifiedUser.name ? modifiedUser.name : user.name}
        />
        <br />
        <input
          type="email"
          name="email"
          defaultValue={modifiedUser.email ? modifiedUser.email : user.email}
        />
        <br />
        <input type="submit" value="Update user" />
      </form>
    </div>
  );
};

export default Update;
