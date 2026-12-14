import placeholder from "../../../assets/placeholder.png";
import desconocido from "../../../assets/desconocido.svg";
export default function CardJugador({
  nombre,
  identidadJugador,
  cargadeidentidades,
  puntajeJugador,
  pantalladeljugador,
  idJugador,
}) {
  return (
    <div className="bg-zinc-900 px-4 border border-zinc-800 rounded-2xl min-h-115">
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
              : cargadeidentidades
                ? placeholder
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
              : cargadeidentidades
                ? "Asignando identidad..."
                : identidadJugador.nombre}
          </h3>
        </div>
      </div>
    </div>
  );
}
