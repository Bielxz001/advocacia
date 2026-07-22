import { WHATSAPP_URL } from "../data/content";
import {FaWhatsapp} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0A0A0A",
        borderTop: "1px solid rgba(245,245,240,0.07)",
        padding: "clamp(40px, 6vw, 72px) clamp(24px, 5vw, 80px) 40px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 48,
            marginBottom: 56,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#F5F5F0",
                marginBottom: 8,
              }}
            >
              Ana Carolina <span style={{ color: "#C9A84C" }}>Silva</span>
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                color: "rgba(245,245,240,0.35)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Advocacia & Consultoria
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 13,
                color: "rgba(245,245,240,0.45)",
                lineHeight: 1.7,
              }}
            >
              OAB/SP 123.456
              <br />
              Rua Augusta, 2100 — Jardins
              <br />
              São Paulo — SP
            </div>
          </div>

          {/* Áreas */}
          <div>
            <h4
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#C9A84C",
                marginBottom: 20,
              }}
            >
              Áreas
            </h4>
            {[
              "Direito de Família",
              "Direito Trabalhista",
              "Direito Civil",
              "Direito Previdenciário",
            ].map((a) => (
              <div
                key={a}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 14,
                  color: "rgba(245,245,240,0.5)",
                  marginBottom: 10,
                }}
              >
                {a}
              </div>
            ))}
          </div>

          {/* Contato */}
          <div>
            <h4
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#C9A84C",
                marginBottom: 20,
              }}
            >
              Contato
            </h4>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: "rgba(245,245,240,0.5)",
                marginBottom: 10,
              }}
            >
              contato@anacarolinasilva.adv.br
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: "rgba(245,245,240,0.5)",
                marginBottom: 24,
              }}
            >
              (11) 99999-9999
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#25D36620",
                border: "1px solid #25D36640",
                color: "#25D366",
                fontFamily: "Inter, sans-serif",
                fontSize: 13,
                fontWeight: 600,
                padding: "10px 18px",
                borderRadius: 4,
                textDecoration: "none",
              }}
            >
              <FaWhatsapp />    
              WhatsApp
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            borderTop: "1px solid rgba(245,245,240,0.07)",
            paddingTop: 28,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              color: "rgba(245,245,240,0.25)",
            }}
          >
            © {new Date().getFullYear()} Ana Carolina Silva Advocacia. Todos os
            direitos reservados.
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              color: "rgba(245,245,240,0.25)",
            }}
          >
            OAB/SP 123.456 · Em conformidade com o Código de Ética da OAB
          </p>
        </div>
      </div>
    </footer>
  );
}
