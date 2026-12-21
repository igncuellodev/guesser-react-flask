import First from "../../../assets/1st.svg";
import Second from "../../../assets/2nd.svg";
import Third from "../../../assets/3rd.svg";

export default function LeaderBoard({ sala, setSala }) {
  const jugadoresOrdenados = sala.jugadores.toSorted(
    (a, b) => b.puntos - a.puntos,
  );
  return (
    <section className="w-full flex items-center justify-center">
      <div className=" mt-10 w-full max-w-120 bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
        <div className="grid grid-cols-3 w-full mb-28 relative">
          <article className="flex justify-center">
            <div className="w-full flex flex-col items-center gap-2 absolute top-10">
              <img className="w-20" src={Second} alt="" />
              <p className="text-xl text-zinc-300">
                {jugadoresOrdenados[1] ? jugadoresOrdenados[1].nombre : "-"}
              </p>
            </div>
          </article>

          <article className="flex justify-center">
            <div className="w-full flex flex-col items-center gap-2">
              <img className="w-20" src={First} alt="" />
              <p className="text-2xl text-zinc-300">
                {jugadoresOrdenados[0].nombre}
              </p>
            </div>
          </article>

          <article className="flex justify-center">
            <div className="w-full flex flex-col items-center gap-2 absolute top-12">
              <img className="w-20" src={Third} alt="" />
              <p className="text-lg text-zinc-300">
                {" "}
                {jugadoresOrdenados[2] ? jugadoresOrdenados[2].nombre : "-"}
              </p>
            </div>
          </article>
        </div>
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
