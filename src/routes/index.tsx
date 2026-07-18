import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ClassesModal } from "@/components/ClassesModal";
import { Swords } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arena dos Heróis — Escolha sua Classe" },
      { name: "description", content: "Modal de classes estilo Brawl Stars com pixel art, lore, habilidades e estatísticas." },
      { property: "og:title", content: "Arena dos Heróis" },
      { property: "og:description", content: "Modal de classes estilo Brawl Stars com pixel art, lore, habilidades e estatísticas." },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState(true);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-2xl mb-8">
        <h1 className="font-display text-5xl sm:text-7xl text-stroke shimmer-text leading-none tracking-wider">
          ARENA DOS HERÓIS
        </h1>
        <p className="mt-4 font-body text-white/80 text-base sm:text-lg">
          Escolha uma classe e descubra suas habilidades, ataques e lore.
        </p>
      </div>

      <button
        onClick={() => setOpen(true)}
        className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-4 border-black/50 card-bevel transition-transform active:scale-95"
        style={{ background: "linear-gradient(180deg, oklch(0.78 0.18 75), oklch(0.6 0.2 50))" }}
      >
        <Swords className="size-6 text-stroke-sm" style={{ color: "#1a1a2e" }} />
        <span className="font-display text-2xl tracking-wider text-stroke-sm" style={{ color: "#1a1a2e" }}>
          ABRIR CLASSES
        </span>
      </button>

      <ClassesModal open={open} onClose={() => setOpen(false)} />
    </main>
  );
}
