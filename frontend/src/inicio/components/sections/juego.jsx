import LobbyNavbar from "../navigations/lobby-nav";
import placeholder from "../../../assets/placeholder.png";
import CardJugador from "../cards/card-jugador";

export default function SalaDeJuego({
  sala,
  setSala,
  jugadores,
  nombreAnfitrion,
}) {
  async function SiguienteRonda(e) {
    e.preventDefault();
    fetch(`http://127.0.0.1:5000/api/salas/${sala.codigo}/ronda`, {
      method: "PATCH",
    })
      .then((response) => response.json())
      .then((data) => console.log(data));
  }
  return (
    <section className="w-full min-h-screen flex flex-col items-center px-10">
      <div className="flex flex-col text-center w-full max-w-5xl py-10 gap-6">
        <LobbyNavbar sala={sala} setSala={setSala} />;
        <div className="w-full flex justify-between gap-4 flex-col sm:flex-row">
          <h2 className="text-white text-xl bg-zinc-900 border border-zinc-800 px-6 py-2 rounded-xl">
            Ronda {sala.ronda}
          </h2>
          {nombreAnfitrion === sala.anfitrion && (
            <button
              className="button-base px-10"
              onClick={(e) => SiguienteRonda(e)}
            >
              Terminar ronda
            </button>
          )}
        </div>
        <div
          id="cards-jugadores"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {jugadores.map((jugador) => (
            <CardJugador
              key={jugador.id}
              nombre={jugador.nombre}
              identidadJugador={jugador.identidad}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
