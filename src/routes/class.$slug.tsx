import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getClass, type Attack, type Ability } from "@/data/classes";
import { ArrowLeft, Heart, Sword, Zap, Shield, Crosshair, Brain, Gauge, Trophy } from "lucide-react";

export const Route = createFileRoute("/class/$slug")({
  head: ({ params }) => {
    const cls = getClass(params.slug);
    return {
      meta: [
        { title: cls ? `${cls.name} — ${cls.title}` : "Classe não encontrada" },
        { name: "description", content: cls?.lore.slice(0, 150) ?? "Detalhe de classe" },
      ],
    };
  },
  loader: ({ params }) => {
    const cls = getClass(params.slug);
    if (!cls) throw notFound();
    return { cls };
  },
  component: ClassPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="font-display text-4xl text-stroke text-white">Classe não encontrada</h1>
      <Link to="/" className="font-display text-yellow-300 underline">Voltar</Link>
    </div>
  ),
});

function ClassPage() {
  const { cls } = Route.useLoaderData();

  return (
    <main
      className="min-h-screen p-4 sm:p-8"
      style={{
        background: `radial-gradient(ellipse at center, ${cls.bgGlow} 0%, oklch(0.18 0.09 265) 70%)`,
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Top nav */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="size-12 rounded-xl bg-black/40 border-2 border-black/50 chip-bevel flex items-center justify-center hover:brightness-125 active:scale-95 transition"
            aria-label="Voltar"
          >
            <ArrowLeft className="size-5 text-white" />
          </Link>
          <div className="flex items-center gap-2 px-4 h-12 rounded-xl bg-[oklch(0.5_0.18_145)] border-2 border-black/50 chip-bevel">
            <Trophy className="size-4 text-white" />
            <span className="font-display text-white text-stroke-sm text-xl leading-none pt-0.5">
              {cls.trophies}
            </span>
          </div>
        </div>

        {/* Hero */}
        <section className="relative rounded-3xl border-4 border-black/50 card-bevel overflow-hidden mb-6 skull-pattern"
          style={{ background: `linear-gradient(180deg, ${cls.cardGradient[0]} 0%, ${cls.cardGradient[1]} 100%)` }}>
          <div className="grid md:grid-cols-[1fr_auto] gap-6 p-6 sm:p-10 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded-md border-2 border-black/50 chip-bevel mb-3"
                style={{ background: cls.rarityColor }}>
                <span className="font-display text-white text-stroke-sm text-sm tracking-widest">
                  {cls.rarity.toUpperCase()} · {cls.role}
                </span>
              </div>
              <h1 className="font-display text-stroke text-5xl sm:text-7xl leading-none mb-2" style={{ color: "#ffe066" }}>
                {cls.name}
              </h1>
              <p className="font-display text-stroke-sm text-xl sm:text-2xl text-white/95 mb-4">
                {cls.title}
              </p>
              <p className="font-body text-white/90 text-sm sm:text-base max-w-xl leading-relaxed">
                {cls.lore}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                <Chip icon={<Zap className="size-4 text-yellow-300" />} label={`Power ${cls.power}`} />
                <Chip icon={<Heart className="size-4 text-red-300" />} label={`${cls.stats.health * 100} HP`} />
                <Chip icon={<Sword className="size-4 text-orange-300" />} label={`${cls.stats.attack * 80} DMG`} />
              </div>
            </div>

            {/* Pixel art portrait */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full blur-3xl opacity-60"
                style={{ background: cls.accent }} />
              <div className="relative size-56 sm:size-72 rounded-3xl border-4 border-black/50 chip-bevel flex items-center justify-center overflow-hidden"
                style={{ background: `radial-gradient(circle, ${cls.accent} 0%, ${cls.bgGlow} 80%)` }}>
                <img
                  src={cls.image}
                  alt={`Pixel art 64x64 de ${cls.name}`}
                  width={816}
                  height={816}
                  className="pixelated w-[90%] h-[90%] object-contain animate-float drop-shadow-[0_8px_0_rgba(0,0,0,0.4)]"
                />
              </div>
              <span className="absolute -bottom-3 right-2 font-pixel text-[10px] px-2 py-1 rounded bg-black/70 text-yellow-300 border border-yellow-300/40">
                64x64 PIXEL ART
              </span>
            </div>
          </div>
        </section>

        {/* Stats */}
        <Section title="ESTATÍSTICAS">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <StatBar label="VIDA" value={cls.stats.health} icon={<Heart className="size-4" />} color="#ef4444" />
            <StatBar label="ATAQUE" value={cls.stats.attack} icon={<Sword className="size-4" />} color="#f97316" />
            <StatBar label="VELOC." value={cls.stats.speed} icon={<Gauge className="size-4" />} color="#22d3ee" />
            <StatBar label="DEFESA" value={cls.stats.defense} icon={<Shield className="size-4" />} color="#3b82f6" />
            <StatBar label="ALCANCE" value={cls.stats.range} icon={<Crosshair className="size-4" />} color="#a3e635" />
            <StatBar label="SKILL" value={cls.stats.skill} icon={<Brain className="size-4" />} color="#c084fc" />
          </div>
        </Section>

        {/* Attacks */}
        <Section title="ATAQUES">
          <div className="grid md:grid-cols-2 gap-4">
            {cls.attacks.map((a: Attack) => (
              <div key={a.name} className="rounded-2xl border-4 border-black/50 card-bevel p-5"
                style={{ background: "oklch(0.3 0.1 265)" }}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="size-10 rounded-lg flex items-center justify-center chip-bevel border-2 border-black/40"
                    style={{ background: cls.accent }}>
                    <Sword className="size-5 text-white" />
                  </div>
                  <h3 className="font-display text-stroke-sm text-xl text-white">{a.name}</h3>
                </div>
                <p className="font-body text-white/80 text-sm mb-3">{a.description}</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded chip-bevel border border-black/40 text-xs font-display text-stroke-sm bg-red-500/80 text-white">
                    DANO {a.damage}
                  </span>
                  <span className="px-2 py-1 rounded chip-bevel border border-black/40 text-xs font-display text-stroke-sm bg-blue-500/80 text-white">
                    CD {a.cooldown}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Abilities */}
        <Section title="HABILIDADES">
          <div className="grid md:grid-cols-2 gap-4">
            {cls.abilities.map((ab: Ability) => (
              <div key={ab.name} className="rounded-2xl border-4 border-black/50 card-bevel p-5"
                style={{ background: "oklch(0.28 0.09 265)" }}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-stroke-sm text-xl text-white">{ab.name}</h3>
                  <span className="px-2 py-0.5 rounded chip-bevel border border-black/40 text-[10px] font-display text-stroke-sm text-white"
                    style={{ background: ab.type === "Passiva" ? "#16a34a" : ab.type === "Ativa" ? "#0ea5e9" : "#f59e0b" }}>
                    {ab.type.toUpperCase()}
                  </span>
                </div>
                <p className="font-body text-white/85 text-sm mb-3">{ab.description}</p>
                <div className="rounded-lg bg-black/35 border border-white/10 p-3">
                  <p className="font-display text-stroke-sm text-xs text-yellow-300 mb-1">DEMONSTRAÇÃO</p>
                  <p className="font-body text-white/80 text-sm italic">{ab.demo}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Super */}
        <Section title="SUPER">
          <div className="rounded-2xl border-4 border-black/50 card-bevel p-6 relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${cls.cardGradient[0]}, ${cls.cardGradient[1]})` }}>
            <div className="skull-pattern absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <div className="size-12 rounded-xl bg-yellow-400 border-2 border-black/50 chip-bevel flex items-center justify-center animate-pulse-glow">
                  <Zap className="size-6 text-black" />
                </div>
                <h3 className="font-display text-stroke text-3xl" style={{ color: "#ffe066" }}>
                  {cls.super.name}
                </h3>
              </div>
              <p className="font-body text-white/95 text-base mb-3">{cls.super.description}</p>
              <div className="rounded-lg bg-black/40 border border-white/10 p-3">
                <p className="font-display text-stroke-sm text-xs text-yellow-300 mb-1">COMO FUNCIONA</p>
                <p className="font-body text-white/90 text-sm italic">{cls.super.demo}</p>
              </div>
            </div>
          </div>
        </Section>

        <div className="h-10" />
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="font-display text-stroke text-2xl sm:text-3xl text-white mb-3 tracking-wider">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Chip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/40 border-2 border-black/50 chip-bevel">
      {icon}
      <span className="font-display text-stroke-sm text-white text-sm leading-none pt-0.5">{label}</span>
    </span>
  );
}

function StatBar({ label, value, icon, color }: { label: string; value: number; icon: React.ReactNode; color: string }) {
  return (
    <div className="rounded-xl border-2 border-black/50 chip-bevel p-3 bg-black/30">
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-display text-stroke-sm text-white text-xs tracking-wider flex items-center gap-1">
          <span style={{ color }}>{icon}</span> {label}
        </span>
        <span className="font-display text-stroke-sm text-white text-sm leading-none pt-0.5">{value}/10</span>
      </div>
      <div className="h-2.5 rounded-full bg-black/60 border border-black/40 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value * 10}%`, background: color, boxShadow: `0 0 8px ${color}` }} />
      </div>
    </div>
  );
}
