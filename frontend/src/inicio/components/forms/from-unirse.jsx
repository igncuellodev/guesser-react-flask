import { useState } from "react";
export default function FormUnirse({
  sala,
  nombre,
  setearNombreJugador,
  guardarIdJugador,
  socket,
}) {
  const url = window.location;
  const parametro1 = new URLSearchParams(url.search);

  const [codigo, setCodigo] = useState(parametro1.get("sala"));

  async function unirseSala(e) {
    e.preventDefault();
    const respuesta = await fetch(
      `http://127.0.0.1:5000/api/salas/${codigo}/jugadores`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre }),
      },
    );
    const datos = await respuesta.json();
    if (respuesta.ok) {
      sala(datos);
      const idJugador = datos.jugadores.find(
        (jugador) => jugador.nombre === nombre,
      ).id;
      guardarIdJugador(idJugador);
      socket.emit("sala:entrar", { codigo: codigo, nombre });
    } else {
      setError(datos.error);
      return alert("No existe la sala con el código que introdujiste");
    }
  }

  return (
    <div className="w-full">
      <form
        className="flex flex-col mt-12 items-center justify-center gap- w-full4"
        onSubmit={(e) => unirseSala(e)}
      >
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="" className="w-full text-zinc-400">
            Nombre
          </label>
          <input
            id="nombre"
            type="text"
            className="input-style"
            placeholder="Escribe tu nombre"
            onChange={(e) => setearNombreJugador(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2 mt-4 w-full">
          <label htmlFor="" className="w-full text-zinc-400">
            Código
          </label>
          <input
            id="codigo"
            type="text"
            value={codigo ? codigo : ""}
            className="input-style"
            placeholder="Escribe el código de la sala"
            onChange={(e) => setCodigo(e.target.value)}
          />
        </div>

        <button className="button-base-100">Unirse a sala</button>
      </form>
    </div>
  );
}
