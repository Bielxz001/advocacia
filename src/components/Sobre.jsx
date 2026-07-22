import { useInView } from "../hooks/useInView";
import { conquistas, WHATSAPP_URL, ATTORNEY_IMAGE } from "../data/content";

export default function Sobre() {
  const { ref, inView } = useInView();

  return (
    <section
      id="sobre"
      style={{
        background: "#0A0A0A",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "clamp(48px, 6vw, 96px)",
          alignItems: "center",
        }}
      >
        {/* Foto */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(-32px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              width: "100%",
              maxWidth: 420,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: -2,
                background: "linear-gradient(135deg, #C9A84C, transparent 60%)",
                borderRadius: 4,
              }}
            />
            <img
              src={ATTORNEY_IMAGE}
              alt="Dra. Ana Carolina"
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "3/4",
                objectFit: "cover",
                borderRadius: 4,
                display: "block",
                filter: "grayscale(20%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: -20,
                background: "#1A1A1A",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: 4,
                padding: "14px 20px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#C9A84C",
                }}
              >
                OAB/SP
              </div>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 11,
                  color: "rgba(245,245,240,0.5)",
                  letterSpacing: "0.1em",
                }}
              >
                123.456
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(32px)",
            transition: "opacity 0.9s 0.2s ease, transform 0.9s 0.2s ease",
          }}
        >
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
            Sobre
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 700,
              color: "#F5F5F0",
              marginBottom: 8,
            }}
          >
            Dra. Ana Carolina Silva
          </h2>
          <div
            style={{
              width: 40,
              height: 2,
              background: "#C9A84C",
              marginBottom: 28,
            }}
          />

          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              lineHeight: 1.8,
              color: "rgba(245,245,240,0.7)",
              marginBottom: 16,
            }}
          >
            Advogada com mais de 12 anos de experiência, dedico minha carreira à
            defesa dos que mais precisam de amparo jurídico. Acredito que a lei
            deve ser instrumento de justiça real — não de burocracia.
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              lineHeight: 1.8,
              color: "rgba(245,245,240,0.7)",
              marginBottom: 36,
            }}
          >
            Cada cliente que chega ao meu escritório carrega uma história. Meu
            papel é transformar essa história em direito reconhecido.
          </p>

          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 40px" }}>
            {conquistas.map((c) => (
              <li
                key={c}
                style={{
                  display: "flex",
                  gap: 12,
                  marginBottom: 14,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#C9A84C",
                    marginTop: 7,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: "rgba(245,245,240,0.7)",
                  }}
                >
                  {c}
                </span>
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid #C9A84C",
              color: "#C9A84C",
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: 15,
              padding: "14px 28px",
              borderRadius: 4,
              textDecoration: "none",
              letterSpacing: "0.04em",
              transition: "background 0.25s, color 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#C9A84C";
              e.currentTarget.style.color = "#0A0A0A";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#C9A84C";
            }}
          >
            Agendar consulta
          </a>
        </div>
      </div>
    </section>
  );
}
