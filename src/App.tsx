import { BrtRoutes } from "./components/BrtRoutes";
import { MetroDiagram } from "./components/MetroDiagram";

function App() {
  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
      }}
    >
      <BrtRoutes />
      <MetroDiagram />
    </div>
  );
}

export default App;
