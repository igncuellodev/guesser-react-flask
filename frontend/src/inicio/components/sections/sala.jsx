import { useEffect } from "react";

export default function SalaView({ sala, setSala }) {
  const jugadores = sala.jugadores;

  useEffect(() => {
    if (!sala) return;
    const timer = setTimeout(async () => {
      const response = await fetch(
        `http://127.0.0.1:5000/api/salas/${sala.codigo}/jugadores`,
      );
      const responseBody = await response.json();
      setSala(responseBody);
    }, 5000);
    return () => clearTimeout(timer);
  }, [sala]);

  return (
    <section className="w-full min-h-screen flex justify-center">
      <div className="text-center w-full max-w-5xl py-10">
        <div className="flex justify-between items-center">
          <p className="text-zinc-600">
            Código sala:
            <span className="font-bold text-2xl text-white">{` ${sala.codigo}`}</span>
          </p>

          <button
            onClick={() => setSala()}
            className="button-base px-10 hover:cursor-pointer hover:scale-105 hover:bg-blue-800"
          >
            Salir
          </button>
        </div>

        <div id="jugadores-section" className="mt-20 flex flex-col">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-zinc-700">Jugadores</h1>
            <span className="text-zinc-300 bg-zinc-900 px-4 py-2 rounded-xl border border-zinc-800">
              {jugadores.length}
              {jugadores.length > 1 ? " jugadores" : " jugador"}
            </span>
          </div>

          <ul className="w-full flex flex-col mt-12 gap-4">
            {jugadores.map((jugador) => (
              <li
                key={jugador}
                className="w-full bg-zinc-900 p-4 rounded-xl border border-zinc-800"
              >
                <div className="flex w-full justify-between items-center">
                  <span className="flex gap-4 items-center">
                    <span className="text-white bg-zinc-950 px-4 py-2 rounded-xl border border-zinc-800 font-bold">
                      {jugador.charAt(0)}
                    </span>
                    <p className=" text-white font-bold text-lg">{jugador}</p>
                  </span>

                  {jugador === sala.anfitrion && (
                    <span className="text-yellow-500">★ Anfitrión</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
