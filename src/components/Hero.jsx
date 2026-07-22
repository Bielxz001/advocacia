import { useState, useEffect } from "react";
import { WHATSAPP_URL, HERO_IMAGE, stats } from "../data/content";

function IconWhatsApp() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#0A0A0A",
      }}
    >
      {/* Camada 1 — Imagem com parallax */}
      <div
        style={{
          position: "absolute",
          inset: "-10%",
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          transform: `translateY(${scrollY * 0.3}px)`,
          willChange: "transform",
        }}
      />

      {/* Camada 2 — Overlay escuro */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(105deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.75) 55%, rgba(10,10,10,0.5) 100%)",
        }}
      />

      {/* Camada 3 — Linha dourada no topo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background:
            "linear-gradient(90deg, transparent, #C9A84C, transparent)",
        }}
      />

      {/* Camada 4 — Conteúdo */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
          width: "100%",
        }}
      >
        {/* Badge OAB */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid rgba(201,168,76,0.4)",
            borderRadius: 2,
            padding: "6px 14px",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#C9A84C",
            }}
          />
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              letterSpacing: "0.12em",
              color: "#C9A84C",
              fontWeight: 500,
              textTransform: "uppercase",
            }}
          >
            OAB/SP 123.456 · 12 anos de experiência
          </span>
        </div>

        {/* Título */}
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(36px, 6vw, 80px)",
            fontWeight: 700,
            lineHeight: 1.1,
            color: "#F5F5F0",
            maxWidth: 720,
            marginBottom: 24,
            letterSpacing: "-0.02em",
          }}
        >
          Seus direitos merecem uma{" "}
          <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
            defesa à altura.
          </em>
        </h1>

        {/* Subtítulo */}
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "rgba(245,245,240,0.7)",
            maxWidth: 520,
            lineHeight: 1.7,
            marginBottom: 48,
          }}
        >
          Advocacia especializada em Direito de Família, Trabalhista e Civil —
          com atendimento humanizado e resultados comprovados.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            alignItems: "center",
          }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "#25D366",
              color: "#fff",
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              padding: "16px 32px",
              borderRadius: 4,
              textDecoration: "none",
              transition: "transform 0.2s, filter 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = "brightness(1.1)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = "brightness(1)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <IconWhatsApp />
            Falar com a Dra. Ana agora
          </a>

          <a
            href="#areas"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              color: "rgba(245,245,240,0.55)",
              textDecoration: "none",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              borderBottom: "1px solid rgba(201,168,76,0.3)",
              paddingBottom: 2,
            }}
          >
            Ver áreas de atuação
          </a>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "clamp(24px, 4vw, 56px)",
            marginTop: 72,
            paddingTop: 40,
            borderTop: "1px solid rgba(245,245,240,0.1)",
            flexWrap: "wrap",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(28px, 4vw, 42px)",
                  fontWeight: 700,
                  color: "#C9A84C",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 13,
                  color: "rgba(245,245,240,0.5)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
