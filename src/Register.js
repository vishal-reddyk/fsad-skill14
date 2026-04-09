import { useState } from "react";
import axios from "axios";

function Register() {

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const register = async () => {
    try {
      await axios.post("http://localhost:8080/api/auth/register", user);
      alert("Registered Successfully!");
    } catch (error) {
      alert("Error in registration");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <input name="username" placeholder="Username" onChange={handleChange} />
      <br /><br />

      <input name="email" placeholder="Email" onChange={handleChange} />
      <br /><br />

      <input name="password" placeholder="Password" onChange={handleChange} />
      <br /><br />

      <button onClick={register}>Register</button>
    </div>
  );
}

export default Register;