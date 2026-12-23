import FirstPlace from "../leaderboards-podium/first-place";
import SecondPlace from "../leaderboards-podium/second-place";
import ThirdPlace from "../leaderboards-podium/third-place";

export default function LeaderBoard({ sala, setSala }) {
  let activar = true;
  let empate = false;
  const jugadoresOrdenados = sala.jugadores.toSorted(
    (a, b) => b.puntos - a.puntos,
  );

  const puntajeJugador1 = jugadoresOrdenados[0].puntos;

  const buscarEmpate = jugadoresOrdenados.filter(
    (jugador) => jugador.puntos === puntajeJugador1,
  );

  if (jugadoresOrdenados.length < 2) {
    activar = false;
  }

  if (buscarEmpate.length >= 2) {
    empate = true;
    activar = false;
  }

  console.log(buscarEmpate);

  return (
    <section className="w-full flex items-center justify-center">
      <div className=" mt-10 w-full max-w-120 bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
        {empate && (
          <div className="w-full mb-10 flex justify-center items-center">
            <h2 className="text-3xl text-zinc-300">Empate!</h2>
          </div>
        )}
        {activar && (
          <div className="grid grid-cols-3 w-full mb-28 relative">
            <SecondPlace
              jugador={
                jugadoresOrdenados[1] ? jugadoresOrdenados[1].nombre : "-"
              }
            />
            <FirstPlace
              jugador={
                jugadoresOrdenados[0] ? jugadoresOrdenados[0].nombre : "-"
              }
            />
            <ThirdPlace
              jugador={
                jugadoresOrdenados[2] ? jugadoresOrdenados[2].nombre : "-"
              }
            />
          </div>
        )}

        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="text-zinc-600 text-left font-medium text-lg pb-3">
                Posición
              </th>
              <th className="text-zinc-600 text-left font-medium text-lg pb-3">
                Jugador
              </th>
              <th className="text-zinc-600 text-left font-medium text-lg pb-3">
                Puntaje
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="pb-6"></td>
            </tr>
            {jugadoresOrdenados.map((jugador, index) => (
              <tr className="w-full" key={jugador.id}>
                <td className="text-zinc-300 pb-5">{index + 1}</td>
                <td className="text-zinc-300 pb-5">{jugador.nombre}</td>
                <td className="text-zinc-300 pb-5">
                  {jugador.puntos} {jugador.puntos === 1 ? "punto" : "puntos"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="button-base-100" onClick={() => setSala()}>
          Volver al inicio
        </button>
      </div>
    </section>
  );
}
