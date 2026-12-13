import { useEffect, useState } from "react";
import ListaJugadores from "../lists/lista-jugadores";
import LobbyNavbar from "../navigations/lobby-nav";
import ModeSelection from "../selections/mode-selection";
import SalaDeJuego from "./juego";

export default function SalaView({
  sala,
  setSala,
  nombreAnfitrion,
  idJugador,
}) {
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

  console.log(idJugador);

  if (sala.estado === "Jugando")
    return (
      <SalaDeJuego
        sala={sala}
        setSala={setSala}
        jugadores={jugadores}
        nombreAnfitrion={nombreAnfitrion}
        idJugador={idJugador}
      />
    );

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

        {nombreAnfitrion === sala.anfitrion ? (
          <div className="w-full flex flex-col border border-zinc-800 bg-zinc-900 p-10 rounded-2xl">
            <h2 className="w-full flex mb-10 text-zinc-300 text-2xl">
              Configuración de la partida
            </h2>

            <ModeSelection sala={sala} />
          </div>
        ) : (
          <h3 className="text-zinc-500 mt-10">
            Esperando a que el anfitrion comience la partida...
          </h3>
        )}
      </div>
    </section>
  );
}
