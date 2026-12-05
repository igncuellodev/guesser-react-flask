export default function FormUnirse() {
  return (
    <div>
      <form
        className="flex flex-col mt-12 items-center justify-center gap-4"
        onSubmit={(e) => crearSala(e)}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="w-full text-zinc-400">
            Nombre
          </label>
          <input
            id="nombre"
            type="text"
            className="input-style"
            placeholder="Escribe tu nombre"
            onChange={(e) => nombreCrear(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2 mt-4">
          <label htmlFor="" className="w-full text-zinc-400">
            Código
          </label>
          <input
            id="nombre"
            type="text"
            className="input-style"
            placeholder="Escribe el código de la sala"
            onChange={(e) => nombreCrear(e.target.value)}
          />
        </div>

        <button className="bg-blue-500 text-white px-10 py-2 transition ease-in mt-10 rounded-xl hover:cursor-pointer hover:scale-105 hover:bg-blue-800">
          Unirse a sala
        </button>
      </form>
    </div>
  );
}
