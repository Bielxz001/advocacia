import { useState, useEffect } from "react";
import { useInView } from "../hooks/useInView";
import { diferenciais, stats } from "../data/content";
import { FaHeart, FaTrophy, FaLock } from "react-icons/fa";

const icons = [
  <FaHeart size={22} color="#C9A84C" />,
  <FaTrophy size={22} color="#C9A84C" />,
  <FaLock size={22} color="#C9A84C" />,
];

function useCounter(target, inView, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return value;
}

function StatCounter({ stat, inView, isLast }) {
  const numericTarget = parseInt(stat.value.replace(/\D/g, ""));
  const suffix = stat.value.replace(/\d/g, "");
  const value = useCounter(numericTarget, inView);

  return (
    <div
      style={{
        padding: "clamp(28px, 4vw, 48px) clamp(16px, 3vw, 40px)",
        textAlign: "center",
        borderRight: isLast ? "none" : "1px solid rgba(245,245,240,0.07)",
      }}
    >
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 700,
          color: "#C9A84C",
        }}
      >
        {value}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 13,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "rgba(245,245,240,0.45)",
          marginTop: 8,
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export default function Diferenciais() {
  const { ref, inView } = useInView();

  return (
    <section
      style={{
        background: "#0A0A0A",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Cabeçalho */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C9A84C",
              marginBottom: 16,
            }}
          >
            Diferenciais
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 700,
              color: "#F5F5F0",
              marginBottom: 20,
            }}
          >
            Por que nos escolher
          </h2>
          <div
            style={{
              width: 48,
              height: 2,
              background: "#C9A84C",
              margin: "0 auto",
            }}
          />
        </div>

        {/* Cards */}
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 40,
            marginBottom: 100,
          }}
        >
          {diferenciais.map((item, i) => (
            <div
              key={item.title}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.7s ${i * 0.15}s ease, transform 0.7s ${i * 0.15}s ease`,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 2,
                  background: "rgba(201,168,76,0.12)",
                  border: "1px solid rgba(201,168,76,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  marginBottom: 24,
                }}
              >
                {icons[i]}
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#F5F5F0",
                  marginBottom: 12,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 15,
                  lineHeight: 1.75,
                  color: "rgba(245,245,240,0.6)",
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Contadores */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            borderTop: "1px solid rgba(245,245,240,0.07)",
            borderBottom: "1px solid rgba(245,245,240,0.07)",
          }}
        >
          {stats.map((s, i) => (
            <StatCounter
              key={s.label}
              stat={s}
              inView={inView}
              isLast={i === stats.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
