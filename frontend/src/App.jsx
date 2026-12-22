import { useState } from "react";
import FormCrear from "./inicio/components/forms/form-crear";
import FormUnirse from "./inicio/components/forms/from-unirse";
import ActionSlection from "./inicio/components/selections/action-selection";
import SalaView from "./inicio/components/sections/sala";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000", {
  autoConnect: true,
  transports: ["websocket"],
});

export default function App() {
  const [sala, setSala] = useState();
  const [error, setError] = useState("");
  const [nombreAnfitrion, setNombreAnfitrion] = useState("");
  const [nombreJugador, setNombreJugador] = useState("");
  const [idJugador, setIdJugador] = useState("");
  const [creaPartida, setCrearPartida] = useState(true);
  const [personajes, setPersonajes] = useState("");

  return (
    <section className="app-wrapper">
      <div className="flex flex-col w-full min-h-screen justify-center items-center">
        {!sala && (
          <h1 className="text-white text-center font-bold text-6xl">Guesser</h1>
        )}
        {sala ? (
          <SalaView
            sala={sala}
            setSala={setSala}
            nombreAnfitrion={sala.anfitrion}
            idJugador={idJugador}
            borrarIdjugador={setIdJugador}
            socket={socket}
          />
        ) : (
          <div className="mt-10 min-h-fit w-full max-w-120 bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
            <ActionSlection
              accion={creaPartida}
              activarAccion={setCrearPartida}
            />
            {creaPartida ? (
              <FormCrear
                sala={setSala}
                nombreCrear={setNombreAnfitrion}
                nombre={nombreAnfitrion}
                error={setError}
                guardarIdJugador={setIdJugador}
                socket={socket}
              />
            ) : (
              <FormUnirse
                sala={setSala}
                nombre={nombreJugador}
                setearNombreJugador={setNombreJugador}
                guardarIdJugador={setIdJugador}
                socket={socket}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
