import { CLASSES, type GameClass } from "@/data/classes";
import { Link } from "@tanstack/react-router";
import { X, Trophy, Zap } from "lucide-react";
import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function ClassesModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="classes-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Fechar"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
      />

      {/* Modal */}
      <div className="relative w-full max-w-6xl max-h-[92vh] flex flex-col animate-pop">
        {/* Frame */}
        <div className="arena-bg skull-pattern rounded-3xl border-4 border-[oklch(0.45_0.12_260)] card-bevel overflow-hidden">
          {/* Header */}
          <div className="relative flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-gradient-to-b from-[oklch(0.4_0.15_265)] to-[oklch(0.3_0.12_265)] border-b-4 border-black/40">
            <button
              onClick={onClose}
              className="size-11 rounded-xl bg-[oklch(0.3_0.1_265)] border-2 border-black/40 chip-bevel flex items-center justify-center hover:brightness-110 active:scale-95 transition"
              aria-label="Voltar"
            >
              <X className="size-5 text-white" />
            </button>

            <div className="flex-1 text-center">
              <h2
                id="classes-modal-title"
                className="font-display text-3xl sm:text-5xl tracking-wider text-stroke leading-none"
                style={{ color: "#ffe066" }}
              >
                CLASSES <span className="text-white/95">{CLASSES.length}/{CLASSES.length}</span>
              </h2>
              <p className="font-body text-xs sm:text-sm text-white/80 mt-1 tracking-wide">
                Por Raridade Descendente
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 h-11 rounded-xl bg-[oklch(0.5_0.18_145)] border-2 border-black/40 chip-bevel">
                <Trophy className="size-4 text-white" />
                <span className="font-display text-white text-stroke-sm text-lg leading-none pt-0.5">6</span>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="overflow-y-auto p-4 sm:p-6 max-h-[calc(92vh-120px)]">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
              {CLASSES.map((cls, i) => (
                <ClassCard key={cls.slug} cls={cls} delay={i * 60} onSelect={onClose} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassCard({
  cls,
  delay,
  onSelect,
}: {
  cls: GameClass;
  delay: number;
  onSelect: () => void;
}) {
  const [topColor, bottomColor] = cls.cardGradient;

  return (
    <Link
      to="/class/$slug"
      params={{ slug: cls.slug }}
      onClick={onSelect}
      style={{ animationDelay: `${delay}ms` }}
      className="group relative block animate-pop focus:outline-none"
    >
      <div
        className="relative rounded-2xl overflow-hidden border-[3px] border-black/50 card-bevel transition-transform duration-150 group-hover:-translate-y-1 group-active:translate-y-0"
        style={{
          background: `linear-gradient(180deg, ${topColor} 0%, ${bottomColor} 100%)`,
        }}
      >
        {/* Top bar: power & trophies */}
        <div className="flex items-center justify-between px-2 pt-2">
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-md chip-bevel border border-black/40"
            style={{ background: "oklch(0.35 0.1 260)" }}
          >
            <span className="font-display text-white text-stroke-sm text-base leading-none pt-0.5">
              {cls.stats.health + cls.stats.attack + cls.stats.defense}
            </span>
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md chip-bevel border border-black/40 bg-black/30">
            <Trophy className="size-3 text-yellow-300" />
            <span className="font-display text-white text-stroke-sm text-sm leading-none pt-0.5">
              {cls.trophies}
            </span>
          </div>
        </div>

        {/* Skull pattern background */}
        <div className="skull-pattern absolute inset-x-0 top-10 bottom-16 opacity-40 pointer-events-none" />

        {/* Character */}
        <div className="relative h-32 sm:h-40 flex items-end justify-center px-2 pt-2">
          <img
            src={cls.image}
            alt={cls.name}
            width={816}
            height={816}
            loading="lazy"
            className="pixelated h-full w-auto object-contain drop-shadow-[0_6px_0_rgba(0,0,0,0.35)] group-hover:scale-105 transition-transform duration-200"
          />
          {/* Role tag */}
          <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-display tracking-wider text-stroke-sm"
            style={{ background: cls.rarityColor, color: "#fff" }}>
            {cls.rarity.toUpperCase()}
          </div>
        </div>

        {/* Name banner */}
        <div className="px-2 pb-2">
          <div className="relative -mb-1">
            <div
              className="rounded-md py-1.5 text-center border-2 border-black/50 chip-bevel"
              style={{ background: "oklch(0.95 0.05 90)" }}
            >
              <span className="font-display text-stroke-sm text-base sm:text-lg tracking-wide leading-none" style={{ color: "#1a1a2e" }}>
                {cls.name}
              </span>
            </div>
          </div>
        </div>

        {/* Footer stats bar */}
        <div className="flex items-stretch border-t-2 border-black/40">
          <div className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-[oklch(0.35_0.12_280)]">
            <div className="size-5 rounded-full bg-pink-500 border border-black/40 flex items-center justify-center">
              <span className="font-display text-white text-stroke-sm text-[10px] leading-none pt-0.5">
                {cls.power}
              </span>
            </div>
            <Zap className="size-3 text-yellow-300" />
            <span className="font-display text-white text-stroke-sm text-xs leading-none pt-0.5">
              {cls.stats.attack * 80}
            </span>
          </div>
          <div className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-[oklch(0.3_0.1_280)] border-l-2 border-black/40">
            <div className="size-3 rounded-full bg-orange-400 border border-black/40" />
            <span className="font-display text-white text-stroke-sm text-xs leading-none pt-0.5">
              {cls.stats.health * 100}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
