import { WHATSAPP_URL } from "../data/content";
import {FaWhatsapp} from "react-icons/fa";

export default function CTA() {
  return (
    <section
      style={{
        background: "#111111",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Linhas douradas */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, #C9A84C40, transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, #C9A84C40, transparent)",
        }}
      />

      {/* Texto decorativo */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(80px, 15vw, 200px)",
          fontWeight: 700,
          color: "rgba(201,168,76,0.03)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        ADVOCACIA
      </div>

      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 12,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#C9A84C",
            marginBottom: 24,
          }}
        >
          Consulta disponível
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 5vw, 60px)",
            fontWeight: 700,
            color: "#F5F5F0",
            lineHeight: 1.15,
            marginBottom: 24,
          }}
        >
          Não deixe seus direitos{" "}
          <em style={{ color: "#C9A84C", fontStyle: "italic" }}>esperarem.</em>
        </h2>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            color: "rgba(245,245,240,0.6)",
            marginBottom: 48,
            lineHeight: 1.7,
          }}
        >
          A primeira conversa é sempre gratuita. Entre em contato agora e
          entenda como podemos proteger seus direitos.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: "#25D366",
            color: "#fff",
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: 18,
            padding: "20px 48px",
            borderRadius: 4,
            textDecoration: "none",
            letterSpacing: "0.02em",
            transition: "transform 0.2s, filter 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.filter = "brightness(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.filter = "brightness(1)";
          }}
        >
            <FaWhatsapp />
           Falar com a Dra. Ana agora
        </a>

        <div
          style={{
            marginTop: 28,
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            color: "rgba(245,245,240,0.35)",
            letterSpacing: "0.06em",
          }}
        >
          Seg – Sex · 9h às 18h &nbsp;·&nbsp; Sáb · 9h às 13h
        </div>
      </div>
    </section>
  );
}
