import placeholder from "../../../assets/placeholder.png";
export default function CardJugador({
  nombre,
  identidadJugador,
  cargadeidentidades,
<<<<<<< HEAD
=======
  puntajejugador,
>>>>>>> 6553071 (feat: change the component structure of cardjugador)
}) {
  return (
    <div className="bg-zinc-900 p-4 border border-zinc-800 rounded-2xl min-h-115">
      <div className="flex flex-col gap-4">
        <img
          src={cargadeidentidades ? placeholder : identidadJugador.imagen_url}
          alt=""
          className="h-80 w-full object-cover rounded-xl"
        />
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex w-full justify-between">
            <span className="flex w-fit text-zinc-600 ">{nombre}</span>
            <p className="text-zinc-600">{puntajejugador} pts</p>
          </div>
          <h3 className="w-full flex text-zinc-100 text-xl font-bold">
            {cargadeidentidades
              ? "Asignando identidad..."
              : identidadJugador.nombre}
          </h3>
        </div>
      </div>
    </div>
  );
}
