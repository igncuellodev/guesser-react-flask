import ModeSelection2 from "../selections/mode-selection2";
import { useState } from "react";

export default function FormCrear({
  sala,
  nombreCrear,
  nombre,
  setearError,
  guardarIdJugador,
  socket,
}) {
  const [personajes, setPersonajes] = useState("");

  async function crearSala(e) {
    e.preventDefault();
    const respuesta = await fetch("http://127.0.0.1:5000/api/salas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, personajes }),
    });
    const datos = await respuesta.json();
    if (respuesta.ok) {
      sala(datos);
      const idJugador = datos.jugadores.find(
        (jugador) => jugador.nombre === nombre,
      ).id;
      guardarIdJugador(idJugador);
      socket.emit("sala:entrar", { codigo: datos.codigo, nombre });
    } else setearError(datos.error);
  }
  return (
    <div className="w-full">
      <form
        className="flex flex-col mt-12 items-center justify-center w-full"
        onSubmit={(e) => crearSala(e)}
      >
        <div className="flex flex-col gap-2 w-full mb-8">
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
        <ModeSelection2 setPersonajes={setPersonajes} />
        <button className="button-base-100">Crear sala</button>
      </form>
    </div>
  );
}
