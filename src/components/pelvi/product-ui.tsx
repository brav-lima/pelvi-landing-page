import type { CSSProperties } from "react";
import { UserPlus, Clock, Wallet } from "lucide-react";
import { SIGNUPS_PAUSED } from "@/lib/signups";

/* Capturas de tela do sistema (clínica de demonstração, dados fictícios). */
/*
 * `crop` (frações da imagem: x, y, w, h) recorta a captura no celular, onde a tela inteira
 * encolhe a ponto de o texto ficar ilegível. Do `sm` para cima a imagem aparece inteira.
 */
type Crop = { x: number; y: number; w: number; h: number };
type ScreenDef = { src: string; width: number; height: number; crop?: Crop; zoomCrop?: Crop };

const SCREENS: Record<string, ScreenDef> = {
  dashboard: { src: "/screens/dashboard.jpg", width: 1622, height: 700 },
  evolucoes: {
    src: "/screens/evolucoes.jpg",
    width: 983,
    height: 468,
    crop: { x: 0.02, y: 0, w: 0.55, h: 0.62 },
  },
  agenda: {
    src: "/screens/agenda.jpg",
    width: 1500,
    height: 863,
    crop: { x: 0.333, y: 0.11, w: 0.27, h: 0.72 },
    zoomCrop: { x: 0.2, y: 0.1, w: 0.54, h: 0.62 },
  },
  financeiro: {
    src: "/screens/financeiro.jpg",
    width: 1577,
    height: 592,
    crop: { x: 0, y: 0, w: 0.5, h: 0.42 },
  },
};

export type ScreenName = "dashboard" | "evolucoes" | "agenda" | "financeiro";

/**
 * Tela do sistema dentro de uma moldura.
 * `tone="dark"`: sobre fundo escuro, com brilho roxo nas bordas e esfumado embaixo,
 * para a tela clara não "cortar" o fundo.
 */
export function Screen({
  name,
  alt,
  zoom = false,
  tone = "light",
  priority = false,
  className = "",
}: {
  name: ScreenName;
  alt: string;
  /** Também recorta no desktop, para uma tela larga caber em coluna estreita sem perder a leitura. */
  zoom?: boolean;
  tone?: "light" | "dark";
  priority?: boolean;
  className?: string;
}) {
  const s = SCREENS[name];
  const dark = tone === "dark";
  const c = s.crop;
  const z = zoom ? s.zoomCrop : undefined;
  const cropStyle = c
    ? ({
        ...(z
          ? {
              "--za": `${(z.w * s.width) / (z.h * s.height)}`,
              "--zw": `${100 / z.w}%`,
              "--zx": `${-(z.x / z.w) * 100}%`,
              "--zy": `${-(z.y / z.h) * 100}%`,
            }
          : {}),
        "--ca": `${(c.w * s.width) / (c.h * s.height)}`,
        "--cw": `${100 / c.w}%`,
        "--cx": `${-(c.x / c.w) * 100}%`,
        "--cy": `${-(c.y / c.h) * 100}%`,
      } as CSSProperties)
    : undefined;
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-background ${
        dark
          ? "border border-white/15 shadow-[0_0_0_1px_hsl(296_28%_60%/0.15),0_30px_120px_-20px_hsl(296_28%_50%/0.55)] [mask-image:linear-gradient(to_bottom,black_72%,transparent)]"
          : "border border-border shadow-soft"
      } ${className}`}
    >
      <div className="p-3 sm:p-4">
        <div
          className={c ? `screen-crop${z ? " screen-crop--zoom" : ""}` : undefined}
          style={cropStyle}
        >
          <img
            src={s.src}
            srcSet={`${s.src.replace(".jpg", "-800.jpg")} 800w, ${s.src} ${s.width}w`}
            sizes={`${c ? `(max-width: 639px) ${Math.round(100 / c.w)}vw, ` : ""}${z ? `(min-width: 1024px) ${Math.round(700 / z.w)}px, ` : ""}(min-width: 1024px) 1200px, 100vw`}
            width={s.width}
            height={s.height}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}

export function StepsFragment() {
  const steps = [
    SIGNUPS_PAUSED
      ? {
          icon: UserPlus,
          t: "Diga que tem interesse",
          d: "Nome, e-mail e WhatsApp. Falamos com você e liberamos o seu acesso.",
        }
      : { icon: UserPlus, t: "Crie sua conta", d: "Nome e e-mail, sem cartão." },
    { icon: Clock, t: "Aproveite 14 dias", d: "Use com as suas pacientes." },
    {
      icon: Wallet,
      t: "Contrate se fizer sentido",
      d: "Cartão, dentro da plataforma.",
    },
  ];
  return (
    <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
      {steps.map(({ icon: Icon, t, d }, n) => (
        <li key={t} className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <p className="mt-4 text-sm font-medium text-muted-foreground">Passo {n + 1}</p>
          <h3 className="mt-1 text-lg font-semibold">{t}</h3>
          <p className="mt-1.5 text-base text-muted-foreground">{d}</p>
        </li>
      ))}
    </ol>
  );
}
