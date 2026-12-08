export default function LobbyNavbar({ sala, setSala }) {
  return (
    <div className="text-center w-full max-w-5xl py-10">
      <div className="flex justify-between items-center">
        <p className="text-zinc-600">
          Código sala:
          <span className="font-bold text-2xl text-white">{` ${sala.codigo}`}</span>
        </p>

        <button
          onClick={() => setSala()}
          className="button-base px-10 hover:cursor-pointer hover:scale-105 hover:bg-blue-800"
        >
          Salir
        </button>
      </div>
    </div>
  );
}
