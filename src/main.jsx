import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/mobile.css";
import "./styles/desktop-theme.css";
import Dashboard from "./pages/Dashboard";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}

createRoot(document.getElementById("root")).render(<App />);
