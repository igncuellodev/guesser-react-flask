export default function ListaJugadores({ sala, jugadores, anfitrion, socket }) {
  async function quitarJugador(e, id, jugador) {
    e.preventDefault();

    const eliminar = confirm(`¿Seguro que quieres eliminar a ${jugador}?`);

    if (eliminar) {
      fetch(`http://127.0.0.1:5000/api/salas/${sala.codigo}/${id}`, {
        method: "DELETE",
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
        });
    }
  }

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
            key={jugador.id}
            className="w-full bg-zinc-900 p-4 rounded-xl border border-zinc-800"
          >
            <div className="flex w-full justify-between items-center">
              <span className="flex gap-4 items-center w-full">
                <span className="text-white bg-zinc-950 px-4 py-2 rounded-xl border border-zinc-800 font-bold">
                  {jugador.nombre.charAt(0)}
                </span>

                {anfitrion && jugador.nombre !== sala.anfitrion ? (
                  <div className="flex w-full justify-between items-center">
                    <p className=" text-white font-bold text-lg">
                      {jugador.nombre}
                    </p>

                    <div className="flex gap-4">
                      <button
                        onClick={() =>
                          socket.emit("sala:anfitrionchange", jugador.id)
                        }
                        className="border border-zinc-700 bg-zinc-800 text-zinc-300 px-6 py-2 rounded-lg cursor-pointer hover:bg-zinc-950 transition ease-in hover:scale-104"
                      >
                        Dar Anfitrión
                      </button>
                      <button
                        value={jugador.id}
                        className="bg-red-500 px-4 rounded text-white hover:bg-red-800 transition-all duration-300 cursor-pointer"
                        onClick={(e) =>
                          quitarJugador(e, jugador.id, jugador.nombre)
                        }
                      >
                        Sacar
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className=" text-white font-bold text-lg">
                    {jugador.nombre}
                  </p>
                )}
              </span>

              {jugador.nombre === sala.anfitrion && (
                <span className="text-yellow-500 w-full flex justify-end">
                  ★ Anfitrión
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
