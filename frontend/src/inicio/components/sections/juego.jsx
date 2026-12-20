import LobbyNavbar from "../navigations/lobby-nav";
import CardJugador from "../cards/card-jugador";
import EmojiPicker from "emoji-picker-react";
import { useEffect, useState } from "react";

export default function SalaDeJuego({
  sala,
  setSala,
  jugadores,
  nombreAnfitrion,
  idJugador,
  socket,
  listaEmojis,
}) {
  const [largoAnterior, setLargoAnterior] = useState(jugadores.length);
  const [abrirEmojis, setAbrirEmojis] = useState(false);
  const [enlaceCopiado, setEnlaceCopiado] = useState(false);

  const largoActual = jugadores.length;
  async function SiguienteRonda(e) {
    e.preventDefault();

    fetch(`http://127.0.0.1:5000/api/salas/${sala.codigo}/ronda`, {
      method: "PATCH",
    })
      .then((response) => response.json())
      .then((data) => console.log(data));
  }
  useEffect(() => {
    console.log("Sala de juego montada");

    if (nombreAnfitrion === sala.anfitrion) {
      if (sala.ronda === 1) {
        console.log("sala de juego mobntada");
        async function asignarIdentidades() {
          fetch(
            `http://127.0.0.1:5000/api/salas/${sala.codigo}/asignar-identidades`,
            {
              method: "PATCH",
            },
          )
            .then((response) => response.json())
            .then((data) => console.log(data));
        }

        asignarIdentidades();
      }
    }
  }, []);

  useEffect(() => {
    if (largoActual > largoAnterior) {
      const jugadorNuevo = jugadores.at(-1);

      console.log(jugadorNuevo);
      async function asignarIdentidadNuevojugador(idJugador) {
        fetch(
          `http://127.0.0.1:5000/api/salas/${sala.codigo}/${idJugador}/asignar-identidad`,
          {
            method: "PATCH",
          },
        )
          .then((response) => response.json())
          .then((data) => {
            setLargoAnterior(largoActual);
            console.log(data);
          });
      }

      asignarIdentidadNuevojugador(jugadorNuevo.id);
    }
  }, [jugadores.length]);

  async function iniciarVotacion() {
    socket.emit("sala:votar");
  }

  async function votar() {
    socket.emit("sala:aprobar");
  }

  async function cancelarVoto() {
    socket.emit("sala:cancelar");
  }

  useEffect(() => {
    if (enlaceCopiado === true) {
      setTimeout(() => {
        setEnlaceCopiado(false);
      }, 1600);
    }
  });

  console.log(enlaceCopiado);
  return (
    <section className="w-full min-h-screen flex flex-col items-center px-10">
      <div className="flex flex-col text-center w-full max-w-5xl py-10 gap-6">
        <LobbyNavbar
          sala={sala}
          setSala={setSala}
          copiarEnlace={setEnlaceCopiado}
        />
        ;
        <div className="w-full flex justify-between gap-4 flex-col sm:flex-row">
          <h2 className="text-white text-xl bg-zinc-900 border border-zinc-800 px-6 py-2 rounded-xl">
            Ronda {sala.ronda}
          </h2>
          {nombreAnfitrion === sala.anfitrion && (
            <button
              className="button-base px-10"
              onClick={(e) => SiguienteRonda(e)}
            >
              Terminar ronda
            </button>
          )}
        </div>
        <div
          id="cards-jugadores"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {jugadores.map((jugador) => (
            <CardJugador
              key={jugador.id}
              nombre={jugador.nombre}
              identidadJugador={jugador.identidad}
              puntajeJugador={jugador.puntos}
              pantalladeljugador={idJugador}
              idJugador={jugador.id}
              votacion={iniciarVotacion}
              activarvotacion={jugador.votacion_activa}
              votar={votar}
              votos={jugador.votos.length}
              jugadores={jugadores.length - 1}
              yapidio={jugador.ya_pidio}
              cancelarVotacion={cancelarVoto}
            />
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-zinc-200">Pistas emoji</h3>
        {listaEmojis.map((emoji) => (
          <span className="text-4xl">{emoji}</span>
        ))}
      </div>
      <div className=" h-fit flex flex-col justify-end items-end fixed bottom-0 right-0 p-10 gap-4">
        {abrirEmojis && (
          <div>
            <EmojiPicker
              colorScheme="dark"
              previewConfig={{ showPreview: false }}
              onEmojiClick={(emojiData) =>
                socket.emit("sala:emoji", emojiData.emoji)
              }
            />
          </div>
        )}

        <button
          className="bg-zinc-800 border border-zinc-700 px-6 py-2 rounded-full text-zinc-300"
          onClick={() => setAbrirEmojis(!abrirEmojis)}
        >
          Pista con emojis 😀
        </button>
      </div>
      {enlaceCopiado && (
        <div className="fixed bottom-0 p-10">
          <h3 className=" bg-zinc-800 border border-zinc-700 px-6 py-2 rounded-full text-zinc-300">
            Enlace copiado correctamente
          </h3>
        </div>
      )}
    </section>
  );
}
