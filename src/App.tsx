import { useNavigate } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

function App() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React Production Boilerplate</h1>

        <button className="primary-button" onClick={() => navigate("/posts")}>
          View Posts
        </button>
      </header>

      <main className="app-content">
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;
