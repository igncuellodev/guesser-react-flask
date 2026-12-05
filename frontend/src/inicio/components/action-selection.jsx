export default function ActionSlection({ accion, activarAccion }) {
  return (
    <div className="bg-zinc-800 mb-5 p-2 flex gap-4 rounded-2xl border border-zinc-700">
      <button
        onClick={() => activarAccion(true)}
        className={accion ? "button-base-50" : "button-base-deactivate"}
      >
        Crear partida
      </button>
      <button
        onClick={() => activarAccion(false)}
        className={accion ? "button-base-deactivate" : "button-base-50"}
      >
        Unirse a partida
      </button>
    </div>
  );
}
