import desconocido from "../../../assets/desconocido.svg";
export default function CardJugador({
  nombre,
  sala,
  identidadJugador,
  puntajeJugador,
  pantalladeljugador,
  idJugador,
  votacion,
  activarvotacion,
  votar,
  votos,
  jugadores,
  yapidio,
  cancelarVotacion,
  nombreanfitrion,
  socket,
}) {
  return (
    <div className="bg-zinc-900 px-4 pb-4 border border-zinc-800 rounded-2xl min-h-115">
      <div className="flex flex-col gap-4 relative">
        <div>
          {pantalladeljugador === idJugador && (
            <p className="ui-confirmation">Este eres tú</p>
          )}
        </div>
        <img
          src={
            pantalladeljugador === idJugador
              ? desconocido
              : identidadJugador.imagen_url
          }
          alt=""
          className="h-80 w-full object-cover rounded-xl"
        />
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex w-full justify-between">
            <span className="flex w-fit text-zinc-600 ">{nombre}</span>
            <p className="text-zinc-600">{puntajeJugador} pts</p>
          </div>
          <h3 className="w-full flex text-zinc-100 text-xl font-bold">
            {pantalladeljugador === idJugador
              ? "Identidad desconocida"
              : identidadJugador.nombre}
          </h3>
        </div>

        {pantalladeljugador === idJugador && !yapidio && (
          <button
            className="button-base-green mt-4"
            onClick={() => {
              votacion();
            }}
          >
            Le achunté
          </button>
        )}

        {activarvotacion === true && pantalladeljugador !== idJugador && (
          <button
            className="button-base-green mt-4"
            onClick={() => {
              votar();
            }}
          >
            Votar
          </button>
        )}

        {yapidio && pantalladeljugador === idJugador && (
          <div className="w-full flex flex-col gap-4 justify-between items-center">
            <div className="flex w-full justify-between items-center">
              <p className="w-fit text-zinc-700">
                {votos} / {jugadores}
              </p>
              <span className=" bg-[#121212] w-[82%] p-2 border border-zinc-800 text-zinc-700 rounded-xl">
                Esperando votos...
              </span>
            </div>
            <button
              className="button-base-red w-full"
              onClick={() => cancelarVotacion()}
            >
              Cancelar votación
            </button>
          </div>
        )}
      </div>

      {nombreanfitrion === sala.anfitrion && nombre !== sala.anfitrion && (
        <div className="mt-4 flex flex-col gap-3">
          <hr className="border-none bg-zinc-800 h-px" />
          <button
            className="border border-zinc-700 bg-zinc-800 text-zinc-300 w-full px-6 py-3 rounded-lg cursor-pointer hover:bg-zinc-950 transition ease-in hover:scale-104"
            onClick={() => socket.emit("sala:anfitrionchange", idJugador)}
          >
            Hacer Anfitrion
          </button>
        </div>
      )}
    </div>
  );
}
