export default function ActionSlection({}) {
  return (
    <div className="mt-10 min-h-fit bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
      <div className="bg-zinc-800 mb-5 p-2 flex gap-4 rounded-2xl border border-zinc-700">
        <button
          onClick={() => setCrearPartida(true)}
          className={creaPartida ? "button-base-50" : "button-base-deactivate"}
        >
          Crear partida
        </button>
        <button
          onClick={() => setCrearPartida(false)}
          className={creaPartida ? "button-base-deactivate" : "button-base-50"}
        >
          Unirse a partida
        </button>
      </div>
    </div>
  );
}
