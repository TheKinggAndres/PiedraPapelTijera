import React, { useState } from "react";
import "./App.css";

export default function App() {
  const opciones = ["Piedra", "Papel", "Tijera"];
  const [eleccionUsuario, setEleccionUsuario] = useState(null);
  const [eleccionPC, setEleccionPC] = useState(null);
  const [resultado, setResultado] = useState("");
  const [puntosUsuario, setPuntosUsuario] = useState(0);
  const [puntosPC, setPuntosPC] = useState(0);

  const jugar = (opcion) => {
    const pc = opciones[Math.floor(Math.random() * 3)];
    setEleccionUsuario(opcion);
    setEleccionPC(pc);

    if (opcion === pc) {
      setResultado("Empate 🤝");
    } else if (
      (opcion === "Piedra" && pc === "Tijera") ||
      (opcion === "Papel" && pc === "Piedra") ||
      (opcion === "Tijera" && pc === "Papel")
    ) {
      setResultado("¡Ganaste 🎉!");
      setPuntosUsuario(puntosUsuario + 1);
    } else {
      setResultado("Perdiste 😢");
      setPuntosPC(puntosPC + 1);
    }
  };

  const reiniciar = () => {
    setEleccionUsuario(null);
    setEleccionPC(null);
    setResultado("");
    setPuntosUsuario(0);
    setPuntosPC(0);
  };

  return (
    <div className="contenedor">
      <h1>Piedra, Papel o Tijera</h1>
      <h2>Marcador</h2>
      <p>Usuario: {puntosUsuario} | PC: {puntosPC}</p>

      <div className="botones">
        {opciones.map((opcion) => (
          <button key={opcion} onClick={() => jugar(opcion)}>
            {opcion}
          </button>
        ))}
      </div>

      {eleccionUsuario && (
        <div className="resultado">
          <p>👉 Tú elegiste: <b>{eleccionUsuario}</b></p>
          <p>💻 La PC eligió: <b>{eleccionPC}</b></p>
          <h3>{resultado}</h3>
        </div>
      )}

      <button className="reiniciar" onClick={reiniciar}>
        Reiniciar juego
      </button>
    </div>
  );
}
