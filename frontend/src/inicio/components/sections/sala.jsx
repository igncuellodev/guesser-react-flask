import { useEffect, useState } from "react";
import ListaJugadores from "../lists/lista-jugadores";
import LobbyNavbar from "../navigations/lobby-nav";
import ModeSelection from "../selections/mode-selection";
import SalaDeJuego from "./juego";
import LeaderBoard from "./leaderboard";

export default function SalaView({ sala, setSala, idJugador, socket }) {
  const jugadores = sala.jugadores;
  const [enlaceCopiado, setEnlaceCopiado] = useState(false);
  const jugadorActual = jugadores.find((jugador) => idJugador === jugador.id);
  const sesionActual = { codigo: sala.codigo, idjugador: idJugador };

  useEffect(() => {
    socket.on("sala:estado", (estado) => {
      setSala(estado);
    });
    return () => socket.off("sala:estado");
  }, []);

  useEffect(() => {
    if (enlaceCopiado === true) {
      setTimeout(() => {
        setEnlaceCopiado(false);
      }, 1600);
    }
  });

  useEffect(() => {
    localStorage.setItem("partida", JSON.stringify(sesionActual));
  }, [sala]);

  if (sala.estado === "final")
    return <LeaderBoard sala={sala} setSala={setSala} />;

  if (sala.estado === "Jugando")
    return (
      <SalaDeJuego
        sala={sala}
        setSala={setSala}
        jugadores={jugadores}
        nombreAnfitrion={jugadorActual.nombre}
        idJugador={idJugador}
        socket={socket}
        listaEmojis={sala.emojis}
      />
    );

  return (
    <section className="w-full min-h-screen flex flex-col items-center bg-center">
      <div className="flex flex-col text-center w-full max-w-5xl py-10 gap-6">
        <LobbyNavbar
          sala={sala}
          setSala={setSala}
          copiarEnlace={setEnlaceCopiado}
        />
        <div id="jugadores-section" className="mt-20 flex flex-col">
          <ListaJugadores
            sala={sala}
            jugadores={jugadores}
            anfitrion={jugadorActual.nombre === sala.anfitrion}
            socket={socket}
          />
        </div>

        {jugadorActual.nombre === sala.anfitrion ? (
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

      {enlaceCopiado && (
        <div className="fixed bottom-0 p-10 animate-[mensajeconfirmacion_0.2s_ease-out]">
          <h3 className=" bg-green-800 border border-green-600 px-6 py-2 rounded-full text-zinc-300">
            Enlace copiado correctamente
          </h3>
        </div>
      )}
    </section>
  );
}
