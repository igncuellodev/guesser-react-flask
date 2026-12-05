export default function SalaView({ sala, setSala }) {
  const jugadores = sala.jugadores;

  return (
    <section className="w-full min-h-screen flex justify-center">
      <div className="text-center w-full max-w-5xl py-10">
        <div className="flex justify-between items-center">
          <p className="text-zinc-600">
            Sala:{" "}
            <span className="font-bold text-2xl text-white">{sala.codigo}</span>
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
              {jugadores.length} jugador
            </span>
          </div>

          <ul className="w-full flex flex-col mt-12">
            {jugadores.map((jugador) => (
              <li
                key={jugadores.length}
                className="w-full flex text-white font-bold bg-zinc-900 p-6 rounded-xl border border-zinc-800"
              >
                {jugador}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
