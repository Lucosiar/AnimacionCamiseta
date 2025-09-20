import { useState } from "react";
import Loading from "./components/Loading";
import MainScene from "./components/MainScene";
import ParticlesScene from "./components/ParticlesScene";
import ShirtScene from "./components/ShirtScene";

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <Loading onFinish={() => setLoading(false)} />;
  }

  return <ShirtScene />;
}

export default App;