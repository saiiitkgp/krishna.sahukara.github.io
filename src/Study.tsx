import { useState, useRef, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { motion } from "motion/react";
import { projects } from "./profile";

// Parametric line studies. The curves are abstract illustrations, never model outputs.
export function StudyArt({ index }: { index: number }) {
  return (
    <svg
      className="study-art"
      viewBox={index === 0 ? "-218 -132 436 380" : "-270 -235 540 470"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={"light" + index}
          gradientTransform="rotate(42 .5 .5)"
        >
          <stop stopColor="#6383ff" />
          <stop offset=".36" stopColor="#dcfcff" />
          <stop offset=".64" stopColor="#4ddcff" />
          <stop offset="1" stopColor="#4162ff" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={"url(#light" + index + ")"} strokeWidth="1.25">
        {Array.from({ length: 64 }, (_, i) => {
          const t = i / 64,
            z = Math.sin(t * Math.PI * 2);
          switch (index) {
            case 0:
              return (
                <ellipse
                  key={i}
                  cx={86 * z}
                  cy={38 * Math.cos(2 * t * Math.PI)}
                  rx="143"
                  ry="76"
                  transform={"rotate(" + t * 360 + ")"}
                />
              );
            case 1:
              return (
                <rect
                  key={i}
                  x={-151 + t * 67}
                  y={-151 + t * 67}
                  width={302 - t * 134}
                  height={302 - t * 134}
                  rx="42"
                  transform={"rotate(" + t * 112 + ")"}
                />
              );
            case 2:
              return (
                <path
                  key={i}
                  d={`M-245 ${40 + 60 * z} Q-151 ${-305 + 390 * t} -44 ${-29 + 96 * t} T130 ${25 - 117 * t} T251 ${z * 104}`}
                  transform="rotate(-16)"
                />
              );
            default:
              return (
                <ellipse
                  key={i}
                  rx="82"
                  ry="135"
                  cx={205 * t - 102}
                  cy={z * 25}
                  transform="rotate(-37)"
                />
              );
          }
        })}
      </g>
    </svg>
  );
}

export type ShowStudy = (index: number) => void;

export function Study({
  index,
  open,
  close,
}: {
  index: number;
  open: ShowStudy;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState(0);
  const p = projects[index];
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  useEffect(() => {
    setStage(0);
    dialog.current!.scrollTop = 0;
    dialog.current!.querySelector("button")?.focus();
  }, [index]);
  return (
    <dialog
      className="study"
      ref={dialog}
      onCancel={close}
      aria-labelledby="study-title"
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="study-body">
        <div className="flex items-center justify-between sticky top-0 study-head">
          <span className="label">Case study 0{index + 1} / 04</span>
          <button
            aria-label="Close case study"
            className="round"
            onClick={close}
          >
            <X />
          </button>
        </div>
        <h2 id="study-title">{p.title}</h2>
        <p>
          {p.company} · {p.field}
        </p>
        <h3>{p.question}</h3>
        <p>{p.brief}</p>
        <h3>My approach</h3>
        <p>{p.approach}</p>
        <div className="flow">
          <div className="label">Explore the workflow</div>
          <div className="steps">
            {p.steps.map(([s], i) => (
              <button
                aria-pressed={i === stage}
                key={s}
                onClick={() => setStage(i)}
              >
                <i />
                {s}
              </button>
            ))}
          </div>
          <motion.p
            key={index + "-" + stage}
            aria-live="polite"
            initial={{ y: 6 }}
            animate={{ y: 0 }}
          >
            {p.steps[stage][1]}
          </motion.p>
        </div>
        <h3>The challenge</h3>
        <p>{p.challenge}</p>
        <h3>Outcome</h3>
        <p>{p.outcome}</p>
        <button
          className="pill dark mt-8"
          onClick={() => open((index + 1) % projects.length)}
        >
          Next case study <ArrowRight />
        </button>
      </div>
    </dialog>
  );
}
