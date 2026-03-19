import { useState } from "react";

const NUMEROS = Array.from({ length: 10 }, (_, i) => i + 1);

function LinhaTabuada({ multiplicador, numero }) {
  const resultado = numero * multiplicador;
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "8px 16px",
      borderRadius: 6,
      background: multiplicador % 2 === 0 ? "#f5f5f5" : "#fff",
      fontSize: 15,
    }}>
      <span>{numero} × {multiplicador}</span>
      <span style={{ fontWeight: "bold" }}>{resultado}</span>
    </div>
  );
}

function CardTabuada({ numero }) {
  return (
    <div style={{
      border: "1px solid #e0e0e0",
      borderRadius: 10,
      overflow: "hidden",
      minWidth: 200,
    }}>
      <div style={{
        background: "#1a1814",
        color: "#fff",
        textAlign: "center",
        padding: "12px",
        fontSize: 18,
        fontWeight: "bold",
        letterSpacing: 1,
      }}>
        Tabuada do {numero}
      </div>
      <div>
        {NUMEROS.map(m => (
          <LinhaTabuada key={m} numero={numero} multiplicador={m} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [numero, setNumero] = useState(1);
  const [modo, setModo] = useState("unica");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f7f4ef; font-family: 'Lato', sans-serif; }
      `}</style>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>

        <h1 style={{ fontSize: 36, fontWeight: "bold", marginBottom: 4 }}>Tabuada</h1>
        <p style={{ color: "#888", marginBottom: 28 }}>Selecione um número ou veja todas de uma vez.</p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 6 }}>
            <button
              onClick={() => setModo("unica")}
              style={{
                padding: "9px 18px", borderRadius: 8, border: "none",
                background: modo === "unica" ? "#1a1814" : "#e0e0e0",
                color: modo === "unica" ? "#fff" : "#333",
                cursor: "pointer", fontWeight: "bold", fontSize: 13,
              }}
            >
              Uma tabuada
            </button>
            <button
              onClick={() => setModo("todas")}
              style={{
                padding: "9px 18px", borderRadius: 8, border: "none",
                background: modo === "todas" ? "#1a1814" : "#e0e0e0",
                color: modo === "todas" ? "#fff" : "#333",
                cursor: "pointer", fontWeight: "bold", fontSize: 13,
              }}
            >
              Todas
            </button>
          </div>

          {modo === "unica" && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {NUMEROS.map(n => (
                <button
                  key={n}
                  onClick={() => setNumero(n)}
                  style={{
                    width: 38, height: 38, borderRadius: 8, border: "none",
                    background: numero === n ? "#c8a84b" : "#e0e0e0",
                    color: numero === n ? "#fff" : "#333",
                    cursor: "pointer", fontWeight: "bold", fontSize: 14,
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>

        {modo === "unica" ? (
          <div style={{ maxWidth: 300 }}>
            <CardTabuada numero={numero} />
          </div>
        ) : (
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
          }}>
            {NUMEROS.map(n => (
              <CardTabuada key={n} numero={n} />
            ))}
          </div>
        )}

      </div>
    </>
  );
}
