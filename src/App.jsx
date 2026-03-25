import { createSignal, Show } from "solid-js";
import Landing from "./components/Landing";
import ARScene from "./components/ARScene";
import OverlayUI from "./components/OverlayUI";

function App() {
  const [isARActive, setIsARActive] = createSignal(false);

  return (
    <div class="relative w-full h-screen overflow-hidden bg-zinc-900 text-white">
      {/* Halaman Intro / Landing */}
      <Show when={!isARActive()}>
        <Landing onStart={() => setIsARActive(true)} />
      </Show>

      {/* AR View */}
      <Show when={isARActive()}>
        <ARScene />
        <OverlayUI onClose={() => setIsARActive(false)} />
      </Show>
    </div>
  );
}

export default App;
