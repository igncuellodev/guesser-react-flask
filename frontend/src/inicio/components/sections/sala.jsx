import { useEffect, useState } from "react";
import ListaJugadores from "../lists/lista-jugadores";
import LobbyNavbar from "../navigations/lobby-nav";
import ModeSelection from "../selections/mode-selection";

export default function SalaView({ sala, setSala, nombreAnfitrion }) {
  const jugadores = sala.jugadores;

  useEffect(() => {
    if (!sala) return;
    const timer = setTimeout(async () => {
      const response = await fetch(
        `http://127.0.0.1:5000/api/salas/${sala.codigo}/jugadores`,
      );
      const responseBody = await response.json();
      setSala(responseBody);
    }, 3000);
    return () => clearTimeout(timer);
  }, [sala]);

  return (
    <section className="w-full min-h-screen flex flex-col items-center bg-center">
      <div className="flex flex-col text-center w-full max-w-5xl py-10 gap-6">
        <LobbyNavbar sala={sala} setSala={setSala} />
        <div id="jugadores-section" className="mt-20 flex flex-col">
          <ListaJugadores
            sala={sala}
            jugadores={jugadores}
            anfitrion={nombreAnfitrion}
          />
        </div>
        {nombreAnfitrion ? <ModeSelection /> : ""}
      </div>
    </section>
  );
}
