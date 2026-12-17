"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Check, Pause, Play } from "lucide-react";
import { proyectos, type Proyecto } from "@/data/proyectos";

const Lightbox = dynamic(() => import("@/components/ui/Lightbox").then((m) => m.Lightbox), { ssr: false });

const ETAPAS = [
  { t: "Diseño y render 3D", estado: "hecho" },
  { t: "Placa flotante de fundación", estado: "actual" },
  { t: "Obra gris", estado: "pendiente" },
  { t: "Acabados", estado: "pendiente" },
  { t: "Entrega", estado: "pendiente" },
] as const;

const rotulo = (alt: string) => {
  const t = alt.replace(/^Render (de la |del |de )/, "");
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** Proyecto en curso: video de dron de la obra + renders de cómo quedará. */
export function V2ObraEnCurso() {
  const proyecto = proyectos.items.find((p) => p.id === "una-planta")!;
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [abierto, setAbierto] = useState<Proyecto | null>(null);
  const [inicio, setInicio] = useState(0);

  // Carga el video solo al acercarse a la sección y elige la versión según el ancho.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) {
            v.src = window.innerWidth < 768 ? "/video/obra-dron-mobile.mp4" : "/video/obra-dron.mp4";
          }
          if (!reduce && !v.dataset.pausado) v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      delete v.dataset.pausado;
      v.play().catch(() => {});
    } else {
      v.dataset.pausado = "1";
      v.pause();
    }
  };

  const renders = proyecto.fotos.slice(0, 4);
  const abrir = (k: number) => {
    setInicio(k);
    setAbierto(proyecto);
  };

  return (
    <section id="obra-en-curso" aria-labelledby="v2-obra-titulo" className="bg-v2-black">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
          <div data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-v2-orange">Obra en curso</p>
            <h2 id="v2-obra-titulo" className="v2-h mt-3 text-[2.2rem] sm:text-5xl lg:text-[3.3rem]">
              Del render a la obra.
            </h2>
            <p className="mt-5 max-w-md text-white/70">
              Antes de mover tierra, usted recorre su casa en 3D. Después la levantamos tal cual se aprobó. Así va hoy la casa de una planta en {proyecto.ubicacion.split(",")[0]}: placa flotante armada y lista para el colado.
            </p>

            <dl className="mt-6 flex flex-wrap gap-px text-sm">
              {[["Área", proyecto.m2], ...(proyecto.detalles ?? [])].map(([k, v]) => (
                <div key={k} className="bg-v2-ink px-4 py-2.5">
                  <dt className="text-[0.7rem] text-white/55">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <ol className="mt-8 border-l border-white/15">
              {ETAPAS.map((e) => (
                <li key={e.t} className="relative flex items-center gap-3 py-2 pl-6 text-sm">
                  <span
                    aria-hidden
                    className={`absolute -left-[7px] grid size-[13px] place-items-center ${
                      e.estado === "hecho" ? "bg-v2-orange" : e.estado === "actual" ? "bg-v2-orange ring-4 ring-v2-orange/30" : "border border-white/30 bg-v2-black"
                    }`}
                  >
                    {e.estado === "hecho" && <Check className="size-2.5 text-v2-black" strokeWidth={4} />}
                  </span>
                  <span className={e.estado === "pendiente" ? "text-white/45" : "font-semibold"}>{e.t}</span>
                  {e.estado === "actual" && (
                    <span className="bg-v2-orange px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-v2-black">Hoy</span>
                  )}
                  <span className="sr-only">{e.estado === "hecho" ? "(completado)" : e.estado === "actual" ? "(etapa actual)" : "(pendiente)"}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="relative aspect-video overflow-hidden bg-v2-ink">
              <video
                ref={ref}
                muted
                loop
                playsInline
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                poster="/img/obra/dron-poster.webp"
                aria-label="Video de dron: placa flotante armada de la Casa San Ramón"
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute left-3 top-3 flex items-center gap-2 bg-v2-black/75 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] backdrop-blur">
                <span aria-hidden className="size-2 animate-pulse rounded-full bg-v2-orange" />
                Vista de dron
              </span>
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pausar video" : "Reproducir video"}
                className="absolute bottom-3 right-3 grid size-10 place-items-center border border-white/40 bg-v2-black/60 backdrop-blur transition hover:border-v2-orange hover:text-v2-orange"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-6">
          <p className="text-sm font-semibold">
            Así va a quedar <span className="text-white/55">· renders del diseño aprobado</span>
          </p>
          <button type="button" onClick={() => abrir(0)} className="v2-link">
            Ver los {proyecto.fotos.length} renders <span aria-hidden className="v2-tri" />
          </button>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-px bg-v2-brown lg:grid-cols-4">
          {renders.map((f, k) => (
            <li key={f.src} className="bg-v2-black" data-reveal style={{ "--i": k } as React.CSSProperties}>
              <button type="button" onClick={() => abrir(k)} className="group relative block aspect-[4/3] w-full overflow-hidden" aria-label={`Ampliar: ${f.alt}`}>
                <Image src={f.src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-1000 ease-brand group-hover:scale-105" />
                <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(18,16,16,.75),transparent_50%)]" />
                <span className="absolute bottom-3 left-3 text-left text-xs font-semibold">{rotulo(f.alt)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {abierto && <Lightbox key={`${abierto.id}-${inicio}`} proyecto={abierto} inicio={inicio} onClose={() => setAbierto(null)} />}
    </section>
  );
}
