import { createSignal, onMount } from "solid-js";
import { Camera, Scan } from "lucide-solid"; // Ganti Sparkles jadi Scan biar lebih 'Tech/Corporate'

export default function Landing(props) {
  const [isLoaded, setIsLoaded] = createSignal(false);
  const [isExiting, setIsExiting] = createSignal(false);

  onMount(() => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 100);
  });

  const handleStart = () => {
    setIsExiting(true);
    setTimeout(() => {
      props.onStart();
    }, 300);
  };

  return (
    <div
      class={`relative w-full h-full flex items-center justify-center bg-[#0a0a0a] overflow-hidden text-slate-100 font-sans transition-opacity duration-500 ease-in-out ${isExiting() ? "opacity-0" : "opacity-100"}`}
    >
      {/* CAHAYA MELAYANG (GLOW) - Nuansa Merah Korporat */}
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-red-900/40 blur-[100px] rounded-full pointer-events-none z-0"></div>
      <div
        class="absolute top-1/4 left-1/4 animate-float w-[200px] h-[200px] bg-rose-700/20 blur-[80px] rounded-full pointer-events-none z-0"
        style={{ "animation-delay": "2s" }}
      ></div>

      {/* BOX KACA (GLASSMORPHISM) - Sudut lebih tegas (rounded-2xl) */}
      <div
        class={`relative z-10 w-11/12 max-w-sm transition-opacity duration-1000 ease-in-out ${isLoaded() ? "opacity-100" : "opacity-0"}`}
      >
        <div class="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 rounded-2xl text-center shadow-2xl relative overflow-hidden">
          {/* Highlight merah halus di atas card */}
          <div class="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent"></div>

          {/* ICON SCANNER / TECH */}
          <div class="flex justify-center mb-6 reveal-up delay-100">
            <div class="p-3.5 bg-red-500/10 rounded-xl border border-red-500/20 shadow-[0_0_20px_rgba(220,38,38,0.15)]">
              <Scan size={24} class="text-red-500" />
            </div>
          </div>

          {/* PRE-TITLE */}
          <h3 class="reveal-up delay-100 text-[11px] tracking-[0.25em] text-red-400/80 font-semibold uppercase mb-2">
            VIP Access
          </h3>

          {/* TITLE - Lebih tegas dan formal */}
          <h1 class="reveal-up delay-200 text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-white drop-shadow-md">
            ANNUAL SUMMIT
          </h1>

          <p class="reveal-up delay-300 text-sm text-slate-400 mb-10 leading-relaxed px-1">
            Arahkan kamera ke undangan fisik Anda untuk memuat pengalaman{" "}
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-400 font-semibold">
              Augmented Reality
            </span>
            .
          </p>

          {/* TOMBOL CALL TO ACTION - Bentuk rounded-xl (bukan full) biar elegan */}
          <div class="reveal-up delay-400 relative">
            <button
              onClick={handleStart}
              class="relative flex w-full items-center justify-center gap-3 bg-red-600 text-white font-semibold py-4 px-8 rounded-xl text-sm tracking-wide uppercase transition-all duration-300 hover:bg-red-500 hover:scale-[1.02] active:scale-95 active:bg-red-700 active:shadow-[inset_0_4px_10px_rgba(0,0,0,0.4)] shadow-[0_8px_20px_rgba(220,38,38,0.25)] group overflow-hidden border border-red-500/50"
            >
              {/* Efek Kilap Putih di Tombol */}
              <div class="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                <div class="relative h-full w-8 bg-white/20"></div>
              </div>

              <Camera
                size={18}
                class="relative z-10 transition-transform duration-300 group-active:scale-90"
              />
              <span class="relative z-10 pt-[1px]">Buka Kamera</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
