import Layout from "./components/Layout";
import DancingCat from "./components/DancingCat";
import AnimationControls from "./components/AnimationControls";
import { useAnimation } from "./hooks/useAnimation";
import "./styles/animations.css";

export default function App() {
  const { isDancing, speed, setSpeed, toggle } = useAnimation(true);

  return (
    <Layout>
      <DancingCat isDancing={isDancing} speed={speed} onToggle={toggle} />
      <AnimationControls
        isDancing={isDancing}
        speed={speed}
        onToggle={toggle}
        onSpeedChange={setSpeed}
      />
    </Layout>
  );
}
