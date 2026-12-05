import { useState } from "react";
import FormCrear from "./inicio/components/form-crear";
import FormUnirse from "./inicio/components/from-unirse";

export default function App() {
  const [sala, setSala] = useState();
  const [error, setError] = useState("");
  const [nombre, setNombre] = useState("");
  const [creaPartida, setCrearPartida] = useState(true);

  console.log(sala);

  return (
    <section className="w-full min-h-screen flex justify-center items-center">
      <div className="flex flex-col">
        <h1 className="text-white text-center font-bold text-6xl">Guesser</h1>

        {sala ? (
          <div className="text-center mt-10">
            <p className="text-zinc-600">Código de sala: {sala.codigo}</p>
            <p className="text-zinc-600">Anfitrion: {sala.anfitrion}</p>

            <button
              onClick={() => setSala()}
              className="bg-blue-500 text-white px-10 py-2 transition ease-in mt-10 rounded-xl hover:cursor-pointer hover:scale-105 hover:bg-blue-800"
            >
              Volver atras
            </button>
          </div>
        ) : (
          <div className="mt-10 min-h-120 bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
            <div className="bg-zinc-800 mb-5 p-2 flex gap-4 rounded-2xl border border-zinc-700">
              <button
                onClick={() => setCrearPartida(true)}
                className={
                  creaPartida
                    ? "bg-blue-500 w-[50%] py-2 rounded-xl text-white"
                    : "bg-zinc-800 text-zinc-500 w-[50%] py-2 rounded-xl"
                }
              >
                Crear partida
              </button>
              <button
                onClick={() => setCrearPartida(false)}
                className={
                  creaPartida
                    ? "bg-zinc-800 text-zinc-500 w-[50%] py-2 rounded-xl"
                    : "bg-blue-500 w-[50%] py-2 rounded-xl text-white "
                }
              >
                Unirse a partida
              </button>
            </div>

            {creaPartida ? (
              <FormCrear
                sala={setSala}
                nombreCrear={setNombre}
                nombre={nombre}
                error={setError}
              />
            ) : (
              <FormUnirse />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
