export default function ListaJugadores({ sala, jugadores }) {
  return (
    <>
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
    </>
  );
}
