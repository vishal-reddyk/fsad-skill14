import { useState } from "react";
import axios from "axios";

function Login() {

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", user);
      localStorage.setItem("username", res.data.username);
      alert("Login Success");
    } catch (error) {
      alert("Invalid Login");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input name="username" placeholder="Username" onChange={handleChange} />
      <br /><br />

      <input name="password" placeholder="Password" onChange={handleChange} />
      <br /><br />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;