

import "bootstrap/dist/css/bootstrap.min.css";
import PlayersList from "./Component/PlayersList";

function App() {
  return (
    <div
      style={{
        background: "linear-gradient(to right, #667eea, #764ba2)",
        minHeight: "100vh",
        padding: "20px"
      }}
    >
      <h1 style={{ textAlign: "center", color: "white" }}>
        ⚽ Football Stars
      </h1>

      <PlayersList />
    </div>
  );
};

export default App;