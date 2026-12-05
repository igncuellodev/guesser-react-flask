export default function SalaView({ sala, setSala }) {
  return (
    <section className="w-full min-h-screen">
      <div className="text-center mt-10">
        <p className="text-zinc-600">Código de sala: {sala.codigo}</p>
        <p className="text-zinc-600">Anfitrion: {sala.anfitrion}</p>

        <button
          onClick={() => setSala()}
          className="bg-blue-500 text-white px-10 py-2 transition ease-in mt-10 rounded-xl hover:cursor-pointer hover:scale-105 hover:bg-blue-800"
        >
          Volver atras
        </button>
      </div>
    </section>
  );
}
