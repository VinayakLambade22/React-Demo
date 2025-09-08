import { useState } from "react";
export default function Form() {
  let [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    password: "",
  });

  //   let handleNameChange = (event) => {
  //     setFullName(event.target.value);
  //   };

  //   let handleUserNameChange = (event) => {
  //     setUserName(event.target.value);
  //   };

  let handleInputChange = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    setFormData({ fullName: "", userName: "", password: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="fullName">Full Name</label>
      <input
        placeholder="Enter your name"
        type="text"
        value={formData.fullName}
        id="fullName"
        name="fullName"
        onChange={handleInputChange}
      />
      <br />
      <br />
      <label htmlFor="userName">User Name</label>
      <input
        placeholder="Enter Username"
        type="text"
        value={formData.userName}
        id="userName"
        name="userName"
        onChange={handleInputChange}
      />
      <br />
      <br />
      <label htmlFor="password">Password</label>
      <input
        placeholder="Enter Password"
        type="password"
        value={formData.password}
        id="password"
        name="password"
        onChange={handleInputChange}
      />
      <button>Submit</button>
    </form>
  );
}
