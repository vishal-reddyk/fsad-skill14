import Register from "./Register";
import Login from "./Login";
import Profile from "./Profile";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Auth App</h1>

      <Register />
      <hr />

      <Login />
      <hr />

      <Profile />
    </div>
  );
}

export default App;