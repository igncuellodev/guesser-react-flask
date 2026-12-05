export default function FormUnirse() {
  return (
    <div>
      <form className="flex flex-col mt-12 items-center justify-center gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="" className="w-full text-zinc-400">
            Nombre
          </label>
          <input
            id="nombre"
            type="text"
            className="input-style"
            placeholder="Escribe tu nombre"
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
          />
        </div>

        <button className="button-base-100">Unirse a sala</button>
      </form>
    </div>
  );
}
