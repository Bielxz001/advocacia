import { useInView } from "../hooks/useInView";
import { depoimentos } from "../data/content";

export default function Depoimentos() {
  const { ref, inView } = useInView();

  return (
    <section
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
            Depoimentos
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
            O que dizem nossos clientes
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
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {depoimentos.map((t, i) => (
            <div
              key={t.name}
              style={{
                background: "#1A1A1A",
                border: "1px solid rgba(245,245,240,0.07)",
                borderRadius: 4,
                padding: "36px 32px",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.7s ${i * 0.15}s ease, transform 0.7s ${i * 0.15}s ease`,
              }}
            >
              {/* Estrelas */}
              <div style={{ display: "flex", gap: 2, marginBottom: 20 }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: "#C9A84C", fontSize: 14 }}>
                    ★
                  </span>
                ))}
              </div>

              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: "italic",
                  fontSize: 17,
                  lineHeight: 1.7,
                  color: "rgba(245,245,240,0.85)",
                  marginBottom: 28,
                }}
              >
                "{t.text}"
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "rgba(201,168,76,0.15)",
                    border: "1px solid rgba(201,168,76,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#C9A84C",
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: 16,
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 600,
                      fontSize: 14,
                      color: "#F5F5F0",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 12,
                      color: "#C9A84C",
                      marginTop: 2,
                    }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
