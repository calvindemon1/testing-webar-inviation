import { X } from "lucide-solid";

export default function OverlayUI(props) {
  return (
    <div
      class="absolute inset-0 z-40 pointer-events-none animate-fade-in"
      style={{ "animation-duration": "1s" }}
    >
      {/* BORDER MAHAL (Tipis, rounded, inset di dalem layar) */}
      <div class="absolute inset-4 sm:inset-6 border-[1.5px] border-white/30 rounded-3xl pointer-events-none mix-blend-overlay shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]"></div>

      {/* Corner Accents (Siku-siku di pojok border biar makin elegan) */}
      <div class="absolute top-4 left-4 w-6 h-6 border-t-[1.5px] border-l-[1.5px] border-white/60 rounded-tl-3xl"></div>
      <div class="absolute top-4 right-4 w-6 h-6 border-t-[1.5px] border-r-[1.5px] border-white/60 rounded-tr-3xl"></div>
      <div class="absolute bottom-4 left-4 w-6 h-6 border-b-[1.5px] border-l-[1.5px] border-white/60 rounded-bl-3xl"></div>
      <div class="absolute bottom-4 right-4 w-6 h-6 border-b-[1.5px] border-r-[1.5px] border-white/60 rounded-br-3xl"></div>

      {/* TOMBOL X DI KANAN ATAS */}
      <div class="absolute top-8 right-8 pointer-events-auto">
        <button
          onClick={() =>
            setTimeout(() => {
              props.onClose();
            }, 200)
          }
          class="flex items-center justify-center p-3 text-white/70 bg-black/20 backdrop-blur-md rounded-full border border-white/10 transition-all duration-150 ease-out hover:bg-white/20 hover:text-white hover:scale-105 active:scale-[0.80] active:bg-red-500/40 active:border-red-500/60"
        >
          <X
            size={20}
            strokeWidth={1.5}
            class="transition-transform duration-150"
          />
        </button>
      </div>
    </div>
  );
}
