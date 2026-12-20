export default function LobbyNavbar({ sala, setSala, copiarEnlace }) {
  const urlSala = `http://localhost:5173/?sala=${sala.codigo}`;
  return (
    <div className="text-center w-full max-w-5xl py-10">
      <div className="flex justify-between items-center">
        <div className="flex flex-col items-start">
          <p className="text-zinc-600">
            Código sala:
            <span className="font-bold text-2xl text-zinc-300">{` ${sala.codigo}`}</span>
          </p>

          <div className="flex gap-4 items-center">
            <p className="text-zinc-300">{urlSala}</p>
            <button
              onClick={() => {
                navigator.clipboard.writeText(urlSala);
                copiarEnlace(true);
              }}
              className="bg-zinc-900 border border-zinc-800 rounded-lg py-1 px-4 text-zinc-300 cursor-pointer hover:bg-zinc-800 transition ease-in hover:scale-102"
            >
              Copiar enlace
            </button>
          </div>
        </div>
        <button onClick={() => setSala()} className="button-base-red">
          Salir
        </button>
      </div>
    </div>
  );
}
