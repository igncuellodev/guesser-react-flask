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
    <section className="w-full min-h-screen flex flex-col items-center bg-center">
      <div className="flex flex-col text-center w-full max-w-5xl py-10 gap-6">
        <LobbyNavbar sala={sala} setSala={setSala} />;
        <div className="w-full max-w-fit px-6 py-2 flex bg-zinc-900 border border-zinc-800 rounded-xl">
          <h2 className="text-white text-xl">Ronda {sala.ronda}</h2>
        </div>
        <div id="cards-jugadores" className="grid grid-cols-3 gap-4">
          {jugadores.map((jugador) => (
            <CardJugador nombre={jugador} imagen={placeholder} />
          ))}
        </div>
      </div>

      {nombreAnfitrion === sala.anfitrion && (
        <button className="button-base-50" onClick={(e) => SiguienteRonda(e)}>
          Terminar ronda
        </button>
      )}
    </section>
  );
}
