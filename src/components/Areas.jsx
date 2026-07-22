import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { areas } from "../data/content";
import {
  FaBalanceScale,
  FaBriefcaseMedical,
  FaShieldAlt,
  FaHome,
} from "react-icons/fa";

const areaIcons = [
  <FaBalanceScale size={28} color="#C9A84C" />,
  <FaBriefcaseMedical size={28} color="#C9A84C" />,
  <FaShieldAlt size={28} color="#C9A84C" />,
  <FaHome size={28} color="#C9A84C" />,
];

function AreaCard({ area, inView, delay, icon }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#1A1A1A",
        border: `1px solid ${hovered ? "rgba(201,168,76,0.6)" : "rgba(245,245,240,0.07)"}`,
        borderRadius: 4,
        padding: "40px 32px",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ${delay}s cubic-bezier(0.16,1,0.3,1), transform 0.7s ${delay}s cubic-bezier(0.16,1,0.3,1), border-color 0.3s`,
        boxShadow: hovered ? "0 8px 40px rgba(201,168,76,0.08)" : "none",
      }}
    >
      <div style={{ marginBottom: 20 }}>{icon}</div>
      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 22,
          fontWeight: 600,
          color: "#F5F5F0",
          marginBottom: 12,
        }}
      >
        {area.title}
      </h3>
      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 15,
          lineHeight: 1.7,
          color: "rgba(245,245,240,0.6)",
        }}
      >
        {area.desc}
      </p>
    </div>
  );
}

export default function Areas() {
  const { ref, inView } = useInView();

  return (
    <section
      id="areas"
      style={{
        background: "#111111",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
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
            Especialidades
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
            Áreas de Atuação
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

        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {areas.map((area, i) => (
            <AreaCard
              key={area.title}
              area={area}
              inView={inView}
              delay={i * 0.12}
              icon={areaIcons[i]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
