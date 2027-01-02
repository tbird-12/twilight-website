import type { CSSProperties, KeyboardEvent } from "react";
import { useState } from "react";
import { useReducedMotion } from "~/components/react/hooks/useReducedMotion";

interface Service {
  label: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  href: string;
  cta: string;
}

interface ServiceHubProps {
  services: Service[];
}

interface Point {
  x: number;
  y: number;
}

const pointForIndex = (index: number, count: number, radius = 37): Point => {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return {
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius,
  };
};

export default function ServiceHub({ services }: ServiceHubProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const reducedMotion = useReducedMotion();
  const selectedService = services[selectedIndex] ?? services[0];

  if (!selectedService) return null;

  const selectService = (index: number) => {
    setSelectedIndex(index);

    const target = -(360 / services.length) * index;
    setRotation((current) => {
      const turns = Math.round((current - target) / 360);
      return target + turns * 360;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % services.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + services.length) % services.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = services.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectService(nextIndex);

    const selector = event.currentTarget.closest("[data-service-selector]");
    requestAnimationFrame(() => {
      selector
        ?.querySelector<HTMLButtonElement>(`[data-service-index="${nextIndex}"]`)
        ?.focus();
    });
  };

  const rigRotation = reducedMotion ? 0 : rotation;
  const counterRotation = reducedMotion ? 0 : -rotation;
  const rigStyle: CSSProperties = {
    transform: `rotateX(4deg) rotateZ(${rigRotation}deg)`,
  };

  return (
    <div className="service-hub-layout grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(17rem,0.75fr)] md:items-center">
      <div
        className="flex gap-2 overflow-x-auto pb-2 md:hidden"
        role="tablist"
        aria-label="Choose a service"
        data-service-selector
      >
        {services.map((service, index) => (
          <button
            key={service.href}
            type="button"
            role="tab"
            aria-selected={selectedIndex === index}
            aria-controls="service-hub-panel"
            tabIndex={selectedIndex === index ? 0 : -1}
            data-service-index={index}
            onClick={() => selectService(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 ${
              selectedIndex === index
                ? "border-cta bg-cta text-cta-fg"
                : "border-border bg-surface text-site-text"
            }`}
          >
            {service.label}
          </button>
        ))}
      </div>

      <div className="service-hub-stage hidden md:block" data-service-selector>
        <div className="service-hub-perspective relative mx-auto aspect-square w-full max-w-[32rem]">
          <div className="service-hub-rig absolute inset-[3%]" style={rigStyle}>
            <svg
              className="absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              {services.map((service, index) => {
                const point = pointForIndex(index, services.length);
                return (
                  <line
                    key={service.href}
                    x1="50"
                    y1="50"
                    x2={point.x}
                    y2={point.y}
                    className={
                      selectedIndex === index
                        ? "service-connector text-cta"
                        : "service-connector text-border-strong"
                    }
                    stroke="currentColor"
                    strokeWidth={selectedIndex === index ? 1.25 : 0.6}
                  />
                );
              })}
            </svg>

            <div
              className="service-hub-center absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cta/30 bg-surface text-center shadow-xl shadow-cta/10"
              style={{ transform: `translate(-50%, -50%) rotateZ(${counterRotation}deg) translateZ(2rem)` }}
            >
              <div>
                <span className="block font-serif text-2xl font-black text-cta">
                  {selectedIndex + 1}
                </span>
                <span className="block text-[0.58rem] font-black uppercase tracking-[0.18em] text-site-sub">
                  Care Path
                </span>
              </div>
            </div>

            {services.map((service, index) => {
              const point = pointForIndex(index, services.length);
              const nodeStyle: CSSProperties = {
                left: `${point.x}%`,
                top: `${point.y}%`,
                transform: `translate3d(-50%, -50%, 1.5rem) rotateZ(${counterRotation}deg)`,
              };

              return (
                <div key={service.href} className="service-hub-node absolute" style={nodeStyle}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedIndex === index}
                    aria-controls="service-hub-panel"
                    tabIndex={selectedIndex === index ? 0 : -1}
                    data-service-index={index}
                    onClick={() => selectService(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`flex min-h-20 w-32 flex-col items-center justify-center rounded-2xl border px-3 py-3 text-center shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-safe:transition motion-safe:duration-300 ${
                      selectedIndex === index
                        ? "border-cta bg-cta text-cta-fg shadow-lg shadow-cta/20"
                        : "border-border bg-surface text-site-text hover:border-cta/50"
                    }`}
                  >
                    <span className="font-serif text-sm font-black leading-tight">
                      {service.label}
                    </span>
                    <span className="mt-1 text-[0.58rem] font-bold uppercase tracking-wider opacity-75">
                      {service.tag}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-site-sub">
          Select a service or use arrow keys to explore.
        </p>
      </div>

      <section
        id="service-hub-panel"
        role="tabpanel"
        aria-live="polite"
        aria-label={`${selectedService.title} details`}
        className="rounded-[2rem] border border-border bg-surface p-6 sm:p-8"
      >
        <p className="text-[0.65rem] font-black uppercase tracking-[0.22em] text-cta">
          {selectedService.tag}
        </p>
        <h3 className="mt-3 font-serif text-2xl font-black tracking-tight text-site-text sm:text-3xl">
          {selectedService.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-site-sub sm:text-base">
          {selectedService.summary}
        </p>
        <ul className="mt-6 space-y-3" aria-label="Key service deliverables">
          {selectedService.deliverables.map((deliverable) => (
            <li key={deliverable} className="flex gap-3 text-sm text-site-text">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cta" aria-hidden="true" />
              <span>{deliverable}</span>
            </li>
          ))}
        </ul>
        <a
          href={selectedService.href}
          aria-label={`${selectedService.cta}: ${selectedService.title}`}
          data-astro-prefetch="viewport"
          className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-black text-cta-fg hover:bg-cta/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 motion-safe:transition"
        >
          {selectedService.cta}
          <span aria-hidden="true">→</span>
        </a>
      </section>

      <style>{`
        .service-hub-perspective {
          perspective: 950px;
        }

        .service-hub-rig,
        .service-hub-node {
          transform-style: preserve-3d;
        }

        .service-hub-rig {
          transition: transform 650ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .service-hub-node {
          transition: transform 650ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .service-connector {
          vector-effect: non-scaling-stroke;
          transition: color 180ms ease, stroke-width 180ms ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .service-hub-rig,
          .service-hub-node,
          .service-connector {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
