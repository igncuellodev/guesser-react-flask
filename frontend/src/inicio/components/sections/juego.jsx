import LobbyNavbar from "../navigations/lobby-nav";
import placeholder from "../../../assets/placeholder.png";
import CardJugador from "../cards/card-jugador";

export default function SalaDeJuego({ sala, setSala, jugadores }) {
  return (
    <section className="w-full min-h-screen flex flex-col items-center bg-center">
      <div className="flex flex-col text-center w-full max-w-5xl py-10 gap-6">
        <LobbyNavbar sala={sala} setSala={setSala} />;
        <div id="cards-jugadores" className="grid grid-cols-3 gap-4">
          {jugadores.map((jugador) => (
            <CardJugador nombre={jugador} imagen={placeholder} />
          ))}
        </div>
      </div>
    </section>
  );
}
