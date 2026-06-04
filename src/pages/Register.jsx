import { useState } from "react";

function Register() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const submitHandler = (e) => {
    e.preventDefault();

    alert("Registered Successfully");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="Username"
      />

      <input
        placeholder="Email"
      />

      <input
        placeholder="Password"
      />

      <button>Register</button>
    </form>
  );
}

export default Register;